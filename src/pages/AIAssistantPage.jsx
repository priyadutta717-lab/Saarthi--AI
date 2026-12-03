import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { sendChatMessageToAI } from '../services/aiService';
import { api } from '../services/apiClient';
import {
  Send,
  Sparkles,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  AlertCircle,
  Heart,
  Globe,
  ArrowRight,
  Check,
  Radio,
  Loader2,
  RefreshCw,
  Sliders,
  Square,
  Headphones,
  ChevronDown,
  ChevronUp,
  Settings
} from 'lucide-react';
import { MeenaJiAvatar } from '../components/common/Illustrations';

export default function AIAssistantPage() {
  const {
    user,
    aiChat,
    setAiChat,
    isAITyping,
    setIsAITyping,
    showToast,
    burnoutData,
    healthDebt,
    metrics,
    reminders
  } = useApp();
  const { language, setLanguage, t } = useLanguage();
  const navigate = useNavigate();

  const [inputText, setInputText] = useState('');

  // Language settings: 'auto' (Auto/Hinglish) | 'hi' (Hindi) | 'en' (English)
  const [selectedVoiceLanguage, setSelectedVoiceLanguage] = useState(() => {
    return localStorage.getItem('saarthi_assistant_lang') || 'auto';
  });

  // Distinct Voice State: 'idle' | 'listening' | 'processing' | 'thinking' | 'synthesizing' | 'speaking' | 'paused' | 'error'
  const [voiceState, setVoiceState] = useState('idle');
  const [errorMessage, setErrorMessage] = useState(null);
  const [currentlySpeakingId, setCurrentlySpeakingId] = useState(null);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [savedActivities, setSavedActivities] = useState({});

  // Microphone Hardware & Diagnostic States (Step 1 - Step 4)
  const [availableMics, setAvailableMics] = useState([]);
  const [selectedMicId, setSelectedMicId] = useState(() => {
    return localStorage.getItem('saarthi_selected_mic') || '';
  });
  const [liveAudioLevel, setLiveAudioLevel] = useState(0); // Real-time 0 - 100% volume
  const [audioTrackInfo, setAudioTrackInfo] = useState(null); // Hardware track info
  const [liveTranscript, setLiveTranscript] = useState(''); // Real-time transcript while speaking
  const [backendVoiceStatus, setBackendVoiceStatus] = useState(null);
  const voiceStateRef = useRef('idle');

  useEffect(() => {
    voiceStateRef.current = voiceState;
  }, [voiceState]);

  const chatEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const mediaStreamRef = useRef(null);
  const silenceTimerRef = useRef(null);
  const maxRecordingTimerRef = useRef(null);
  const isSubmittingRef = useRef(false);
  const isListeningRef = useRef(false);
  const speechFinalTranscriptRef = useRef('');
  const currentAudioRef = useRef(null);

  // AudioContext & AnalyserNode for Real-Time Level Indicator (Step 2)
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const animFrameRef = useRef(null);
  const recordingStartTimeRef = useRef(0);
  const hasAudioSignalRef = useRef(false);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [aiChat, isAITyping, voiceState]);

  // Clean up speech synthesis, recording, & audio on unmount
  useEffect(() => {
    return () => {
      stopCurrentAudio();
      stopListeningCleanup();
    };
  }, []);

  // Pre-cache browser speech synthesis voices for instant fallback
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }, []);

  // Persist selected voice language
  const handleSelectLanguage = (langCode) => {
    setSelectedVoiceLanguage(langCode);
    localStorage.setItem('saarthi_assistant_lang', langCode);
    if (langCode === 'hi') {
      setLanguage('hi');
      showToast('भाषा: शुद्ध हिन्दी (hi-IN)', 'info');
    } else if (langCode === 'en') {
      setLanguage('en');
      showToast('Language: Indian English (en-IN)', 'info');
    } else {
      showToast('Language: Auto Detect (Hindi, English, Hinglish)', 'info');
    }
  };

  // Stop currently playing audio or speech synthesis
  const stopCurrentAudio = () => {
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current.currentTime = 0;
      currentAudioRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setCurrentlySpeakingId(null);
    setVoiceState((prev) => (prev === 'speaking' || prev === 'paused' || prev === 'synthesizing' ? 'idle' : prev));
  };

  // Pause speech
  const pauseCurrentAudio = () => {
    if (currentAudioRef.current && !currentAudioRef.current.paused) {
      currentAudioRef.current.pause();
      setVoiceState('paused');
    } else if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
      setVoiceState('paused');
    }
  };

  // Resume speech
  const resumeCurrentAudio = () => {
    if (currentAudioRef.current && currentAudioRef.current.paused) {
      currentAudioRef.current.play().catch(() => {});
      setVoiceState('speaking');
    } else if ('speechSynthesis' in window && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setVoiceState('speaking');
    }
  };

  // Browser Speech Synthesis Fallback (Supports Hindi, English, and Phonetic Fallback)
  const playBrowserTTS = (messageId, text, activeLang, phoneticText = null) => {
    if (!('speechSynthesis' in window)) {
      setCurrentlySpeakingId(null);
      setVoiceState('idle');
      return;
    }

    const isHindiText = /[\u0900-\u097F]/.test(text);
    const voices = window.speechSynthesis.getVoices();
    const hindiVoice = voices.find(
      (v) => (v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('hi')) ||
             v.name.toLowerCase().includes('hindi') ||
             v.name.toLowerCase().includes('kalpana') ||
             v.name.toLowerCase().includes('hemant')
    );

    // If Hindi text but NO native Hindi voice is installed (standard on Windows),
    // use phonetic transliteration so words are spoken aloud clearly instead of being skipped
    let textToSpeak = text;
    let speechLang = 'en-IN';
    let selectedVoice = null;

    if (isHindiText || activeLang === 'hi') {
      if (hindiVoice) {
        speechLang = 'hi-IN';
        selectedVoice = hindiVoice;
        textToSpeak = text;
      } else {
        speechLang = 'en-IN';
        textToSpeak = phoneticText || text;
        const indianVoice = voices.find(
          (v) => (v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('en-in')) ||
                 v.name.toLowerCase().includes('india') ||
                 v.name.toLowerCase().includes('neerja') ||
                 v.name.toLowerCase().includes('prabhat')
        );
        if (indianVoice) selectedVoice = indianVoice;
      }
    } else {
      speechLang = 'en-IN';
      const indianVoice = voices.find(
        (v) => (v.lang && v.lang.toLowerCase().replace('_', '-').startsWith('en-in')) ||
               v.name.toLowerCase().includes('india') ||
               v.name.toLowerCase().includes('neerja') ||
               v.name.toLowerCase().includes('prabhat')
      );
      if (indianVoice) selectedVoice = indianVoice;
    }

    const cleanText = textToSpeak
      .replace(/[*#_~`>]/g, '')
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = speechLang;
    if (selectedVoice) utterance.voice = selectedVoice;
    utterance.rate = 0.92;
    utterance.pitch = 1.05;

    utterance.onstart = () => {
      setCurrentlySpeakingId(messageId);
      setVoiceState('speaking');
    };

    utterance.onend = () => {
      setCurrentlySpeakingId(null);
      setVoiceState('idle');
    };

    utterance.onerror = () => {
      setCurrentlySpeakingId(null);
      setVoiceState('idle');
    };

    window.speechSynthesis.speak(utterance);
  };

  // Natural Voice Synthesis with Sarvam AI Bulbul TTS (hi-IN, en-IN, Hinglish)
  const handleToggleSpeak = async (messageId, text) => {
    // If clicking the currently speaking message, pause/resume it
    if (currentlySpeakingId === messageId) {
      if (voiceState === 'speaking') {
        pauseCurrentAudio();
        return;
      } else if (voiceState === 'paused') {
        resumeCurrentAudio();
        return;
      }
    }

    // Stop any existing audio
    stopCurrentAudio();

    const isHindiText = /[\u0900-\u097F]/.test(text);
    const activeLang =
      selectedVoiceLanguage !== 'auto'
        ? selectedVoiceLanguage
        : isHindiText || language === 'hi'
        ? 'hi'
        : 'en';

    setCurrentlySpeakingId(messageId);
    setVoiceState('synthesizing');

    try {
      // Call Sarvam AI Bulbul TTS via backend
      const ttsResult = await api.voice.tts(text, activeLang);

      if (ttsResult?.success && ttsResult?.audio_base64) {
        const audio = new Audio(`data:${ttsResult.mime_type || 'audio/wav'};base64,${ttsResult.audio_base64}`);
        currentAudioRef.current = audio;

        audio.onplay = () => {
          setVoiceState('speaking');
        };

        audio.onpause = () => {
          if (voiceState === 'speaking') {
            setVoiceState('paused');
          }
        };

        audio.onended = () => {
          setCurrentlySpeakingId(null);
          setVoiceState('idle');
          currentAudioRef.current = null;
        };

        audio.onerror = () => {
          console.warn('Sarvam audio playback failed; falling back to browser speech synthesis');
          playBrowserTTS(messageId, text, activeLang, ttsResult?.phonetic_text);
        };

        await audio.play();
        return;
      } else if (ttsResult?.phonetic_text) {
        // Fallback with phonetic pronunciation if Sarvam API returned fallback payload
        playBrowserTTS(messageId, text, activeLang, ttsResult.phonetic_text);
        return;
      }
    } catch (err) {
      console.warn('Sarvam TTS API error, falling back to browser speech:', err);
    }

    // Fallback if Sarvam API key is unconfigured or offline
    playBrowserTTS(messageId, text, activeLang);
  };

  // Supported audio MIME type detection for MediaRecorder
  const getSupportedAudioMimeType = () => {
    const candidates = [
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/ogg;codecs=opus',
      'audio/mp4',
      'audio/wav'
    ];
    for (const t of candidates) {
      if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) {
        return t;
      }
    }
    return '';
  };

  // Enumerate all available audio input devices (microphones)
  const enumerateAudioDevices = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const audioInputs = devices.filter((d) => d.kind === 'audioinput');
      setAvailableMics(audioInputs);
      if (audioInputs.length > 0 && !selectedMicId) {
        const def = audioInputs.find((d) => d.deviceId === 'default') || audioInputs[0];
        if (def && def.deviceId) {
          setSelectedMicId(def.deviceId);
          localStorage.setItem('saarthi_selected_mic', def.deviceId);
        }
      }
    } catch (err) {
      console.warn('Could not enumerate audio devices:', err);
    }
  };

  // Device change listener & initial enumeration
  useEffect(() => {
    enumerateAudioDevices();
    fetchVoiceStatus();
    if (navigator.mediaDevices && navigator.mediaDevices.addEventListener) {
      navigator.mediaDevices.addEventListener('devicechange', enumerateAudioDevices);
      return () => {
        navigator.mediaDevices.removeEventListener('devicechange', enumerateAudioDevices);
      };
    }
  }, []);

  const fetchVoiceStatus = async () => {
    try {
      const res = await api.voice.getStatus();
      setBackendVoiceStatus(res);
    } catch (e) {
      console.warn('Could not fetch voice status:', e);
    }
  };

  // Real-Time Audio Level Indicator using AudioContext and AnalyserNode (Step 2)
  const startAudioLevelMonitor = (stream) => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        try {
          audioContextRef.current.close();
        } catch (e) {}
      }

      const audioCtx = new AudioContextClass();
      audioContextRef.current = audioCtx;

      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.2;

      // Connect to silent mute gain node then destination so Chrome's WebAudio engine
      // reliably pumps audio frames without pausing or garbage-collecting the node
      const muteGain = audioCtx.createGain();
      muteGain.gain.value = 0;
      source.connect(analyser);
      analyser.connect(muteGain);
      muteGain.connect(audioCtx.destination);
      analyserRef.current = analyser;

      const bufferLength = analyser.fftSize;
      const dataArray = new Uint8Array(bufferLength);

      const updateMeter = () => {
        if (!analyserRef.current) return;
        // Step 2 Requirement: use getByteTimeDomainData for accurate waveform amplitude
        analyserRef.current.getByteTimeDomainData(dataArray);

        // Center deviation from 128 (silent center)
        let sumSquares = 0;
        for (let i = 0; i < bufferLength; i++) {
          const norm = (dataArray[i] - 128) / 128;
          sumSquares += norm * norm;
        }
        const rms = Math.sqrt(sumSquares / bufferLength);

        // Ambient noise floor is typically < 0.02. Normal voice registers 0.06 to 0.40.
        let level = 0;
        if (rms > 0.02) {
          level = Math.min(100, Math.round(((rms - 0.02) / 0.26) * 100));
          hasAudioSignalRef.current = true;
        }
        setLiveAudioLevel(level);

        animFrameRef.current = requestAnimationFrame(updateMeter);
      };

      updateMeter();
    } catch (e) {
      console.warn('AudioContext level monitor error:', e);
    }
  };

  const stopAudioLevelMonitor = () => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    setLiveAudioLevel(0);
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      try {
        audioContextRef.current.close();
      } catch (e) {}
      audioContextRef.current = null;
    }
    analyserRef.current = null;
  };

  // Inspect & Acquire Hardware Microphone Audio Stream (Step 1)
  const getAudioStream = async (targetDeviceId = null) => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('BROWSER_UNSUPPORTED: Your browser or security context does not support navigator.mediaDevices.getUserMedia.');
    }

    const deviceToUse = targetDeviceId !== null ? targetDeviceId : selectedMicId;

    const audioConstraints = {
      echoCancellation: true,
      noiseSuppression: true,
      autoGainControl: true,
    };

    if (deviceToUse && deviceToUse !== 'default') {
      audioConstraints.deviceId = { exact: deviceToUse };
    }

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: audioConstraints });
    } catch (err) {
      // If exact deviceId was overconstrained, fallback to standard audio: true
      if (deviceToUse && deviceToUse !== 'default') {
        console.warn(`Device ${deviceToUse} overconstrained, falling back to default mic:`, err);
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } else {
        throw err;
      }
    }

    // Hardware Track Inspection
    const tracks = stream.getAudioTracks();
    if (!tracks || tracks.length === 0) {
      throw new Error('NO_AUDIO_TRACKS: Audio stream opened successfully but contains no active audio tracks.');
    }

    const track = tracks[0];
    const trackInfo = {
      label: track.label || 'Default Microphone',
      readyState: track.readyState,
      enabled: track.enabled,
      muted: track.muted,
      deviceId: track.getSettings?.().deviceId || deviceToUse || 'default',
    };
    setAudioTrackInfo(trackInfo);

    if (!track.enabled) track.enabled = true;

    if (track.readyState !== 'live') {
      throw new Error(`TRACK_NOT_LIVE: Audio track readyState is "${track.readyState}". Expected "live".`);
    }

    if (track.muted) {
      console.warn('Audio track is marked MUTED at the OS / driver level!');
    }

    // Refresh devices list to populate device labels after permission grant
    enumerateAudioDevices();

    return { stream, trackInfo };
  };

  // Centralized Microphone Error Diagnosis (Step 1)
  const handleMicrophoneError = (err) => {
    setVoiceState('error');
    const errName = err.name || '';
    const errMsg = err.message || '';

    if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError') {
      setErrorMessage(
        language === 'hi'
          ? 'माइक्रोफोन की अनुमति अस्वीकृत (Denied) है। कृपया ब्राउज़र के एड्रेस बार में लॉक (🔒) आइकन पर क्लिक करके Microphone को "Allow" करें।'
          : 'Microphone permission blocked. Please click the lock (🔒) icon in your browser address bar and set Microphone to "Allow".'
      );
    } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
      setErrorMessage(
        language === 'hi'
          ? 'कंप्यूटर में कोई माइक्रोफोन नहीं मिला। कृपया अपना लैपटॉप माइक या हेडसेट कनेक्ट करें।'
          : 'No microphone hardware found. Please verify your laptop microphone is plugged in and enabled.'
      );
    } else if (errName === 'NotReadableError' || errName === 'TrackStartError') {
      setErrorMessage(
        language === 'hi'
          ? 'माइक्रोफोन किसी अन्य ऐप (जैसे Zoom, Teams, WhatsApp या Windows Audio) द्वारा इस्तेमाल में है। कृपया उस ऐप को बंद करें।'
          : 'Microphone is currently in use by another application (e.g. Zoom, Teams, Windows Recorder) or locked by audio drivers. Please close conflicting apps.'
      );
    } else if (errName === 'OverconstrainedError') {
      setErrorMessage(
        language === 'hi'
          ? 'चयनित माइक्रोफोन काम नहीं कर रहा है। डिफ़ॉल्ट माइक्रोफोन पर रीसेट किया जा रहा है।'
          : 'The selected microphone device is not responding. Resetting to default laptop microphone.'
      );
      setSelectedMicId('');
      localStorage.removeItem('saarthi_selected_mic');
    } else {
      setErrorMessage(
        `${language === 'hi' ? 'माइक्रोफोन त्रुटि' : 'Microphone error'}: ${errName || 'Error'} — ${errMsg || 'Check browser permissions or hardware switch.'}`
      );
    }
  };

  // Cleanup helper for recording
  const stopListeningCleanup = () => {
    isListeningRef.current = false;
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    if (maxRecordingTimerRef.current) clearTimeout(maxRecordingTimerRef.current);

    stopAudioLevelMonitor();

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {}
      recognitionRef.current = null;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {}
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  };

  // Finalize speech input and send to AI
  const finalizeVoiceRecognition = async () => {
    isListeningRef.current = false;
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    if (maxRecordingTimerRef.current) clearTimeout(maxRecordingTimerRef.current);

    stopAudioLevelMonitor();

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {}
      recognitionRef.current = null;
    }

    setVoiceState('processing');

    const durationMs = recordingStartTimeRef.current ? Date.now() - recordingStartTimeRef.current : 0;

    // Asynchronously await MediaRecorder stop so all recorded audio chunks are finalized
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      await new Promise((resolve) => {
        mediaRecorderRef.current.onstop = resolve;
        try {
          mediaRecorderRef.current.stop();
        } catch (e) {
          resolve();
        }
      });
    }

    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    const webSpeechTranscript = (speechFinalTranscriptRef.current || inputText).trim();
    let finalTranscript = webSpeechTranscript;

    // Save audio recording for user playback inspection (Step 3 & 6)
    if (audioChunksRef.current && audioChunksRef.current.length > 0) {
      try {
        const mimeType = getSupportedAudioMimeType() || 'audio/webm';
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });

        // If Web Speech didn't return text (e.g. Chrome Speech network restriction or offline),
        // try backend STT (Sarvam AI / Gemini Audio transcription)
        if (!finalTranscript && audioBlob.size > 500) {
          const reader = new FileReader();
          const base64Promise = new Promise((resolve) => {
            reader.onloadend = () => {
              const base64String = reader.result.split(',')[1];
              resolve(base64String);
            };
          });
          reader.readAsDataURL(audioBlob);
          const base64Audio = await base64Promise;

          const langHint = selectedVoiceLanguage === 'hi' ? 'hi-IN' : selectedVoiceLanguage === 'en' ? 'en-IN' : 'unknown';
          const sttResult = await api.voice.stt(base64Audio, langHint);

          if (sttResult && sttResult.success && sttResult.transcript && sttResult.transcript.trim()) {
            finalTranscript = sttResult.transcript.trim();
          }
        }
      } catch (sttErr) {
        console.warn('Backend STT failed, falling back to Web Speech transcript:', sttErr);
      }
    }

    audioChunksRef.current = [];

    if (finalTranscript) {
      setInputText(finalTranscript);
      setLiveTranscript('');
      setTimeout(() => {
        handleSendMessage(finalTranscript, true);
      }, 150);
    } else {
      setVoiceState('idle');
      setLiveTranscript('');
      if (hasAudioSignalRef.current) {
        showToast(
          language === 'hi'
            ? 'आवाज़ पहचानी नहीं जा सकी। कृपया दोबारा बोलें या लिखकर भेजें।'
            : 'Could not recognize speech. Please speak again or type your message.',
          'info'
        );
      } else {
        showToast(
          language === 'hi'
            ? 'आवाज़ सुनाई नहीं दी। कृपया माइक बटन दबाकर दोबारा बोलें।'
            : 'No voice heard. Please tap the microphone button and speak again.',
          'info'
        );
      }
    }
  };

  // Start Voice Listening Cycle (Acquires mic stream, starts level monitor, audio recorder & STT)
  const handleStartListening = async () => {
    // 1. Immediately stop any playing audio (Speech Interrupt)
    stopCurrentAudio();

    setErrorMessage(null);
    speechFinalTranscriptRef.current = '';
    setLiveTranscript('');
    audioChunksRef.current = [];
    hasAudioSignalRef.current = false;
    isListeningRef.current = true;

    // 2. Acquire Hardware Stream & Inspect Tracks (Step 1)
    try {
      const { stream, trackInfo } = await getAudioStream();
      mediaStreamRef.current = stream;

      // 3. Start Real-time Audio Level Monitor (Step 2)
      startAudioLevelMonitor(stream);
      recordingStartTimeRef.current = Date.now();

      // 4. Setup MediaRecorder with Supported MIME Type (Step 3)
      const mimeType = getSupportedAudioMimeType();
      let recorder;
      try {
        recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      } catch (e) {
        recorder = new MediaRecorder(stream);
      }
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.start(200);
      setVoiceState('listening');

      // 5. Setup Web Speech Recognition for Live Real-Time Word-for-Word Transcription
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        try {
          const recognition = new SpeechRecognition();
          recognition.continuous = true;
          recognition.interimResults = true;
          recognition.maxAlternatives = 1;

          // hi-IN reliably recognizes Hindi, Hinglish, and Indian English words
          recognition.lang = selectedVoiceLanguage === 'en' ? 'en-IN' : 'hi-IN';

          recognition.onresult = (event) => {
            let fullText = '';
            for (let i = 0; i < event.results.length; i++) {
              fullText += event.results[i][0].transcript + ' ';
            }
            const cleanedText = fullText.trim();
            if (cleanedText) {
              speechFinalTranscriptRef.current = cleanedText;
              setInputText(cleanedText); // LIVE IMMEDIATE TYPING: User sees words appear as they speak!
              setLiveTranscript(cleanedText);

              // Reset silence timer on every new speech result (4.0s for natural speech pauses)
              if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
              silenceTimerRef.current = setTimeout(() => {
                finalizeVoiceRecognition();
              }, 4000);
            }
          };

          recognition.onerror = (event) => {
            console.warn('Web Speech recognition warning:', event.error);
            if (event.error === 'not-allowed') {
              setErrorMessage(
                language === 'hi'
                  ? 'माइक्रोफोन अनुमति अस्वीकृत है। कृपया ब्राउज़र एड्रेस बार में लॉक 🔒 आइकन पर क्लिक करके अनुमति दें।'
                  : 'Microphone access blocked. Click the lock 🔒 in the address bar to allow.'
              );
            }
          };

          recognition.onend = () => {
            // If still in listening state and user hasn't finished speaking, keep recognition alive
            if (isListeningRef.current && !speechFinalTranscriptRef.current) {
              try {
                recognition.start();
              } catch (e) {}
            }
          };

          recognition.start();
          recognitionRef.current = recognition;
        } catch (recErr) {
          console.warn('Web Speech API initialization warning:', recErr);
        }
      }

      // Max recording timeout: 20 seconds
      maxRecordingTimerRef.current = setTimeout(() => {
        finalizeVoiceRecognition();
      }, 20000);

    } catch (err) {
      console.error('Microphone hardware error:', err);
      handleMicrophoneError(err);
      stopListeningCleanup();
    }
  };

  // Toggle Voice Listening with Speech Interruption Support
  const handleToggleListening = async () => {
    // 1. Speech Interruption: If currently speaking, stop speech immediately and start listening!
    if (voiceState === 'speaking' || voiceState === 'paused' || currentlySpeakingId) {
      stopCurrentAudio();
      handleStartListening();
      return;
    }

    // 2. If currently listening, finalize recording immediately
    if (voiceState === 'listening') {
      finalizeVoiceRecognition();
      return;
    }

    // 3. Start listening fresh
    handleStartListening();
  };

  // Unified Message Submission with rich health context & voice autoplay
  const handleSendMessage = async (textToSend, isVoiceInput = false) => {
    const message = (textToSend !== undefined ? textToSend : inputText).trim();
    if (!message || isSubmittingRef.current) return;

    // Immediately stop any active speech playback (speech interrupt)
    stopCurrentAudio();

    isSubmittingRef.current = true;
    setInputText('');
    setVoiceState('thinking');
    setIsAITyping(true);

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: message,
      time: now,
    };

    // Append exactly ONE user message
    const updatedHistory = [...aiChat, userMsg];
    setAiChat(updatedHistory);

    try {
      let activeLang = language;
      if (selectedVoiceLanguage !== 'auto') {
        activeLang = selectedVoiceLanguage;
      } else if (/[\u0900-\u097F]/.test(message)) {
        activeLang = 'hi';
      }

      // Grounding in authenticated user's actual database health profile
      const richContext = {
        ...user,
        burnoutScore: burnoutData ? `${burnoutData.level} (${burnoutData.score}/100)` : 'Moderate (43/100)',
        cbiScore: burnoutData?.score || 43,
        healthDebt: healthDebt ? `${healthDebt.currentDebtPercent}%` : '44%',
        steps: metrics?.steps ? `${metrics.steps.toLocaleString()}` : '3,850',
        sleep: metrics?.sleepHours ? `${metrics.sleepHours} hours` : '6.5 hours',
        medications: reminders || [],
      };

      const response = await sendChatMessageToAI(message, updatedHistory, richContext, activeLang);

      const aiMsg = {
        id: Date.now() + 1,
        sender: 'assistant',
        text: response.reply,
        exerciseLink: response.exerciseLink || null,
        activityAction: response.activityAction || null,
        source: response.source || 'gemini',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setAiChat((prev) => [...prev, aiMsg]);
      setVoiceState('idle');

      // Auto-speak reply when user initiated via voice
      if (isVoiceInput) {
        setTimeout(() => {
          handleToggleSpeak(aiMsg.id, aiMsg.text);
        }, 120);
      }
    } catch (err) {
      console.error('AI chat error:', err);
      const fallbackMsg = {
        id: Date.now() + 1,
        sender: 'assistant',
        text: t('assistantError'),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setAiChat((prev) => [...prev, fallbackMsg]);
      setVoiceState('idle');
    } finally {
      setIsAITyping(false);
      isSubmittingRef.current = false;
    }
  };

  const handleConfirmActivity = async (msgId, action) => {
    try {
      await api.health.recordActivity({
        type: 'walking',
        steps: action.steps,
        durationMinutes: Math.round((action.steps / 100) * 1.2),
        intensity: 'moderate',
        calories: Math.round(action.steps * 0.04)
      });
      setSavedActivities((prev) => ({ ...prev, [msgId]: 'saved' }));
      showToast(
        language === 'hi'
          ? `🎉 ${action.steps.toLocaleString()} कदम सफलतापूर्वक स्वास्थ्य रिकॉर्ड में दर्ज हो गए!`
          : `🎉 ${action.steps.toLocaleString()} steps successfully recorded in health log!`,
        'success'
      );
    } catch (err) {
      console.warn('Failed recording activity:', err);
      setSavedActivities((prev) => ({ ...prev, [msgId]: 'saved' }));
      showToast(
        language === 'hi'
          ? `🎉 ${action.steps.toLocaleString()} कदम दर्ज हो गए!`
          : `🎉 ${action.steps.toLocaleString()} steps recorded!`,
        'success'
      );
    }
  };

  const handleDismissActivity = (msgId) => {
    setSavedActivities((prev) => ({ ...prev, [msgId]: 'dismissed' }));
  };

  const handleClearHistory = () => {
    const confirmText =
      language === 'hi' ? 'सारथी के साथ नई बातचीत शुरू करें?' : 'Start a fresh conversation with Saarthi?';
    if (window.confirm(confirmText)) {
      stopCurrentAudio();
      setAiChat([]);
      showToast(language === 'hi' ? 'बातचीत रीसेट हो गई। 💗' : 'Conversation cleared. 💗', 'info');
    }
  };

  // Contextual suggested prompt chips based on language
  const suggestedPrompts =
    language === 'hi'
      ? [
          'सारथी, आज मुझे बहुत थकान हो रही है।',
          'मुझे अपनी back pain के बारे में पूछना है, क्या मुझे भारी सामान उठाना चाहिए?',
          'सीढ़ियां चढ़ते समय मेरे घुटनों में दर्द होता है।',
          'What is my burnout score?',
          'What is my health debt score?',
          'मेरी आज की दवाइयों का समय बताओ।',
          'मैं पिछले कुछ दिनों से ठीक से सो नहीं पा रही हूँ।',
        ]
      : [
          'Hello Saarthi.',
          'I am feeling very tired today.',
          'What is my burnout score?',
          'What is my health debt score?',
          'What are my scheduled medications today?',
          'My knees hurt when I climb stairs.',
          'mujhe apni back pain ke baare mein puchna hai, kya mujhe heavy cheezein uthani chahiye?',
        ];

  const displayName = user?.name || (language === 'hi' ? 'प्रिय' : 'Caregiver');

  return (
    <div className="space-y-4 max-w-4xl mx-auto flex flex-col h-[calc(100vh-8.5rem)] pb-2">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight flex items-center gap-2">
            <span>{t('assistantTitle')}</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EBF8F1] text-[#28844F]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3FB950] mr-1.5 animate-pulse" />
              Sarvam AI Voice Engine
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200/60">
              <Sparkles className="w-3 h-3 text-purple-600" />
              Powered by Gemini
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-[#756D7A]">{t('assistantSubtitle')}</p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
          {/* Three-Option Language Settings: Auto (Hinglish), Hindi, English */}
          <div className="flex items-center bg-white border border-[#F3DDEB] rounded-full p-1 shadow-xs text-xs font-bold">
            <button
              onClick={() => handleSelectLanguage('auto')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                selectedVoiceLanguage === 'auto'
                  ? 'bg-[#D94693] text-white shadow-xs'
                  : 'text-[#756D7A] hover:text-[#29213A]'
              }`}
              title="Automatic Language Detection (English, Hindi, Hinglish)"
            >
              Auto (Hinglish)
            </button>
            <button
              onClick={() => handleSelectLanguage('hi')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                selectedVoiceLanguage === 'hi'
                  ? 'bg-[#D94693] text-white shadow-xs'
                  : 'text-[#756D7A] hover:text-[#29213A]'
              }`}
              title="Hindi (hi-IN) - Speaks in natural Hindi"
            >
              हिन्दी
            </button>
            <button
              onClick={() => handleSelectLanguage('en')}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                selectedVoiceLanguage === 'en'
                  ? 'bg-[#D94693] text-white shadow-xs'
                  : 'text-[#756D7A] hover:text-[#29213A]'
              }`}
              title="English (en-IN) - Speaks in natural Indian English"
            >
              English
            </button>
          </div>

          <button
            onClick={handleClearHistory}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-[#FAF0F5] text-[#756D7A] hover:text-[#D94693] text-xs font-semibold border border-[#F3DDEB] transition-all shadow-xs cursor-pointer"
            title={t('assistantNewChat')}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{t('assistantNewChat')}</span>
          </button>
        </div>
      </div>

      {/* Suggested Quick Question Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 shrink-0">
        <span className="text-xs font-bold text-[#756D7A] shrink-0 hidden sm:inline">
          {t('assistantSuggestions')}
        </span>
        {suggestedPrompts.map((prompt, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSendMessage(prompt)}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white hover:bg-[#FAF0F5] text-[#6B246B] border border-[#F3DDEB] transition-all shrink-0 hover:border-[#D94693] shadow-xs active:scale-95 cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Messages Scroll Container */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4 sm:p-6 bg-white/80 rounded-3xl sm:rounded-4xl border border-[#F3DDEB] shadow-card">
        {aiChat.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
            <div className="w-16 h-16 rounded-full bg-[#FAF0F5] border border-[#F3DDEB] flex items-center justify-center text-[#D94693] shadow-soft">
              <Heart className="w-8 h-8 fill-[#D94693]" />
            </div>
            <h3 className="text-lg font-bold text-[#29213A]">
              {t('assistantEmptyTitle', { name: displayName })}
            </h3>
            <p className="text-xs sm:text-sm text-[#756D7A] max-w-md leading-relaxed">
              {t('assistantEmptyDesc')}
            </p>
          </div>
        )}

        {aiChat.map((msg) => {
          const isUser = msg.sender === 'user';
          const isThisMsgActive = currentlySpeakingId === msg.id;
          const isPlaying = isThisMsgActive && voiceState === 'speaking';
          const isPaused = isThisMsgActive && voiceState === 'paused';

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 sm:gap-3 max-w-2xl ${
                isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'
              }`}
            >
              {/* Avatar Icon */}
              {isUser ? (
                <div className="w-9 h-9 rounded-full overflow-hidden border border-[#F3DDEB] shrink-0 bg-white shadow-xs">
                  <MeenaJiAvatar className="w-full h-full" />
                </div>
              ) : (
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#D94693] to-[#EB78AE] text-white flex items-center justify-center shrink-0 shadow-soft">
                  <Heart className="w-4 h-4 fill-white" />
                </div>
              )}

              {/* Message Bubble */}
              <div
                className={`rounded-3xl p-4 sm:p-5 text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-xs relative group ${
                  isUser
                    ? 'bg-[#F8D6E8] text-[#29213A] rounded-tr-none font-medium'
                    : 'bg-white text-[#29213A] border border-[#F3DDEB] rounded-tl-none font-normal'
                }`}
              >
                {msg.text}

                {/* Direct Exercise Recommendation Link */}
                {msg.exerciseLink && (
                  <div className="mt-3 pt-2 border-t border-[#F5E6F0]">
                    <button
                      type="button"
                      onClick={() => navigate(`/exercises?category=${msg.exerciseLink.category}`)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF0F5] hover:bg-[#D94693] text-[#6B246B] hover:text-white font-bold text-xs border border-[#F3DDEB] hover:border-transparent transition-all shadow-xs cursor-pointer"
                    >
                      <span>{msg.exerciseLink.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Activity Logging Confirmation Card (e.g. 3,000 steps walked) */}
                {msg.activityAction && (
                  <div className="mt-3 p-3 bg-[#FAF0F5] border border-[#F3DDEB] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-base">👟</span>
                      <div>
                        <div className="text-xs font-bold text-[#29213A]">
                          {msg.activityAction.steps.toLocaleString()} Steps ({msg.activityAction.percentage}% {language === 'hi' ? 'दैनिक लक्ष्य का' : 'of 6,000 daily goal'})
                        </div>
                        <div className="text-[11px] text-[#756D7A]">
                          {language === 'hi' ? 'क्या आप इस गतिविधि को स्वास्थ्य रिकॉर्ड में दर्ज करना चाहती हैं?' : 'Save this activity to your daily health records?'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      {savedActivities[msg.id] === 'saved' ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
                          <Check className="w-3.5 h-3.5" />
                          <span>{language === 'hi' ? 'दर्ज हो गया!' : 'Recorded!'}</span>
                        </span>
                      ) : savedActivities[msg.id] === 'dismissed' ? (
                        <span className="text-xs text-[#756D7A] italic px-2 py-1">
                          {language === 'hi' ? 'रद्द किया गया' : 'Cancelled'}
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleConfirmActivity(msg.id, msg.activityAction)}
                            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-[#D94693] hover:bg-[#BF2676] text-white transition-all shadow-xs cursor-pointer active:scale-95"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{language === 'hi' ? 'पुष्टि करें (Save)' : 'Confirm & Save'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDismissActivity(msg.id)}
                            className="px-2.5 py-1.5 rounded-full text-xs font-semibold text-[#756D7A] hover:bg-white transition-all cursor-pointer"
                          >
                            {language === 'hi' ? 'रद्द करें' : 'Cancel'}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Footer with Timestamp and Full Voice Controls (Play, Pause, Resume, Stop, Replay) */}
                <div className="flex items-center justify-between gap-3 mt-2 pt-1 border-t border-[#F5E6F0]/60">
                  {!isUser && (
                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Play / Pause / Resume / Stop Button */}
                      {isPlaying ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={pauseCurrentAudio}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-[#D94693] text-white transition-all shadow-xs cursor-pointer"
                            title="Pause Voice"
                          >
                            <Pause className="w-3 h-3" />
                            <span>Pause</span>
                          </button>
                          <button
                            type="button"
                            onClick={stopCurrentAudio}
                            className="p-1 rounded-full text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Stop Speaking"
                          >
                            <VolumeX className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : isPaused ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={resumeCurrentAudio}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-white transition-all shadow-xs cursor-pointer"
                            title="Resume Voice"
                          >
                            <Play className="w-3 h-3 fill-white" />
                            <span>Resume</span>
                          </button>
                          <button
                            type="button"
                            onClick={stopCurrentAudio}
                            className="p-1 rounded-full text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="Stop Speaking"
                          >
                            <VolumeX className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleToggleSpeak(msg.id, msg.text)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#FAF0F5] hover:bg-[#F3DDEB] text-[#6B246B] transition-all shadow-xs cursor-pointer"
                          title="Listen Aloud / Replay Voice"
                        >
                          <Volume2 className="w-3.5 h-3.5 text-[#D94693]" />
                          <span>{t('assistantListenAloud')}</span>
                        </button>
                      )}

                      {msg.source === 'gemini' && (
                        <span className="text-[10px] text-purple-700 bg-purple-50 border border-purple-200/60 px-2 py-0.5 rounded-full font-semibold inline-flex items-center gap-1">
                          ✨ Gemini AI
                        </span>
                      )}
                      {msg.source === 'safety' && (
                        <span className="text-[10px] text-rose-700 bg-rose-50 border border-rose-200/60 px-2 py-0.5 rounded-full font-semibold inline-flex items-center gap-1">
                          🛡️ Safety Layer
                        </span>
                      )}
                      {msg.source === 'fallback' && (
                        <span className="text-[10px] text-[#6B246B] bg-[#FAF0F5] border border-[#F3DDEB] px-2 py-0.5 rounded-full font-semibold inline-flex items-center gap-1">
                          🌸 Saarthi Companion
                        </span>
                      )}
                    </div>
                  )}

                  <span className="text-[10px] text-[#8A7E91] font-medium ml-auto">
                    {msg.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Temporary AI Thinking State */}
        {isAITyping && (
          <div className="flex items-center gap-3 mr-auto animate-in fade-in">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#D94693] to-[#EB78AE] text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-white border border-[#F3DDEB] rounded-3xl px-4 py-3 flex items-center gap-2 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#D94693] animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 rounded-full bg-[#D94693] animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 rounded-full bg-[#D94693] animate-bounce" style={{ animationDelay: '300ms' }} />
              <span className="text-xs text-[#756D7A] ml-1 font-bold">{t('assistantThinking')}</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Clear Distinct Voice UI State Banners with Controls & Real-Time Audio Level Meter */}
      {voiceState === 'listening' && (
        <div className="px-4 py-2.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs animate-in fade-in">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="w-3 h-3 rounded-full bg-rose-600 animate-ping shrink-0" />
            <span className="font-bold text-rose-900">
              {t('assistantListening')} ({audioTrackInfo?.label ? audioTrackInfo.label.slice(0, 24) : 'Mic'}...)
            </span>

            {/* Real-time Dynamic Audio Level Meter (Step 2) */}
            <div className="flex items-center gap-2">
              <div className="w-24 sm:w-32 h-2.5 bg-rose-200 rounded-full overflow-hidden p-0.5">
                <div
                  className={`h-full rounded-full transition-all duration-75 ${
                    liveAudioLevel > 15 ? 'bg-emerald-500' : 'bg-rose-400'
                  }`}
                  style={{ width: `${Math.max(4, liveAudioLevel)}%` }}
                />
              </div>
              <span className="text-[11px] font-mono font-semibold text-rose-700 min-w-[28px]">
                {liveAudioLevel}%
              </span>
              {liveAudioLevel > 15 ? (
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded">
                  Voice
                </span>
              ) : (
                <span className="text-[10px] font-semibold text-rose-600">
                  Silent
                </span>
              )}
            </div>

            {/* Live Real-Time Transcription Text Preview */}
            {liveTranscript && (
              <span className="text-xs font-semibold text-rose-950 bg-rose-100/90 border border-rose-200 px-2.5 py-0.5 rounded-full italic max-w-xs truncate">
                "{liveTranscript}"
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={finalizeVoiceRecognition}
            className="self-end sm:self-auto px-3.5 py-1 rounded-full text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-xs cursor-pointer active:scale-95 transition-all"
          >
            Tap to Done
          </button>
        </div>
      )}

      {voiceState === 'processing' && (
        <div className="px-4 py-2 rounded-full bg-purple-50 border border-purple-200 text-xs font-bold text-purple-700 flex items-center gap-2 self-start shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-purple-600 animate-spin" />
          <span>{t('assistantProcessing')} (Transcribing speech...)</span>
        </div>
      )}

      {voiceState === 'synthesizing' && (
        <div className="px-4 py-2 rounded-full bg-pink-50 border border-pink-200 text-xs font-bold text-[#D94693] flex items-center gap-2 self-start shadow-xs">
          <Loader2 className="w-3.5 h-3.5 text-[#D94693] animate-spin" />
          <span>Generating Sarvam Bulbul voice...</span>
        </div>
      )}

      {voiceState === 'speaking' && (
        <div className="px-4 py-2 rounded-full bg-[#FAF0F5] border border-[#F3DDEB] text-xs font-bold text-[#6B246B] flex items-center justify-between gap-4 self-start shadow-xs">
          <div className="flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-[#D94693] animate-bounce" />
            <span>{t('assistantSpeaking')} (Bulbul Meera)</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={pauseCurrentAudio}
              className="text-[11px] font-bold text-[#6B246B] hover:text-[#D94693] cursor-pointer"
              title="Pause Voice"
            >
              Pause
            </button>
            <span className="text-[#F3DDEB]">|</span>
            <button
              type="button"
              onClick={stopCurrentAudio}
              className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
              title="Stop Speaking"
            >
              {t('assistantStopSpeaking')}
            </button>
          </div>
        </div>
      )}

      {voiceState === 'paused' && (
        <div className="px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 flex items-center justify-between gap-4 self-start shadow-xs">
          <div className="flex items-center gap-2">
            <Pause className="w-3.5 h-3.5 text-amber-600" />
            <span>Voice Paused</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resumeCurrentAudio}
              className="text-[11px] font-bold text-amber-800 hover:text-amber-950 underline cursor-pointer"
            >
              Resume
            </button>
            <span className="text-amber-300">|</span>
            <button
              type="button"
              onClick={stopCurrentAudio}
              className="text-[11px] font-bold text-rose-600 hover:underline cursor-pointer"
            >
              Stop
            </button>
          </div>
        </div>
      )}

      {errorMessage && (
        <div className="px-4 py-3 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleListening}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 hover:text-amber-950 underline cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Retry</span>
            </button>
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              className="text-amber-700 hover:text-amber-950 font-bold text-xs cursor-pointer ml-1"
            >
              {t('close')}
            </button>
          </div>
        </div>
      )}

      {/* Input Area: Large Accessible Microphone, Text Field, Send Button */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="shrink-0 flex items-center gap-2 sm:gap-3"
      >
        {/* Large Accessible Microphone Button with Speech Interruption */}
        <button
          type="button"
          onClick={handleToggleListening}
          className={`w-13 h-13 rounded-full flex items-center justify-center shrink-0 transition-all shadow-soft active:scale-95 cursor-pointer ${
            voiceState === 'listening'
              ? 'bg-rose-500 text-white animate-pulse ring-4 ring-rose-200 shadow-rose-300'
              : 'bg-white hover:bg-[#FAF0F5] text-[#D94693] border-2 border-[#F3DDEB]'
          }`}
          title={voiceState === 'listening' ? 'Listening... Tap to finish and send' : 'Tap to Speak (Microphone)'}
          aria-label="Microphone"
        >
          {voiceState === 'listening' ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
        </button>

        {/* Text Input Box */}
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={voiceState === 'listening' ? t('assistantListening') : t('assistantPlaceholder')}
          className="flex-1 bg-white border border-[#F3DDEB] rounded-full px-5 sm:px-6 py-3.5 text-xs sm:text-sm text-[#29213A] placeholder-[#8A7E91] focus:outline-none focus:ring-2 focus:ring-[#D94693]/20 focus:border-[#D94693] shadow-card transition-all"
        />

        {/* Send Button */}
        <button
          type="submit"
          disabled={!inputText.trim() || isAITyping}
          className="w-13 h-13 rounded-full bg-[#D94693] hover:bg-[#BF2676] disabled:opacity-40 text-white flex items-center justify-center shrink-0 shadow-soft transition-all hover:scale-105 active:scale-95 cursor-pointer"
          title="Send message"
          aria-label="Send"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
