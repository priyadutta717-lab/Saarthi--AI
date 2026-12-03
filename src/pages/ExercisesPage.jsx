import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Heart,
  Sparkles,
  Clock,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  X,
  ChevronRight,
  Shield,
  Activity,
  Smile
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  CatCowVisual,
  SeatedTwistVisual,
  ShoulderRollVisual,
  ChildsPoseVisual,
  KneeExtensionVisual,
  AnkleCirclesVisual,
  DeepBreathingVisual,
  ChairSitToStandVisual,
  StepIllustrationBadge
} from '../components/common/ExerciseVisuals';

// Visual Category Cards with English and Hindi labels
const CONCERNS = [
  { id: 'back', labelEn: 'Back & Posture', labelHi: 'कमर और पीठ', icon: '🧘‍♀️', descEn: 'Spine alignment & lumbar ease', descHi: 'रीढ़ की हड्डी और कमर का आराम' },
  { id: 'knee', labelEn: 'Knee Comfort', labelHi: 'घुटनों का आराम', icon: '🦵', descEn: 'Low-impact joint mobility', descHi: 'जोड़ों की कोमल गतिशीलता' },
  { id: 'neck', labelEn: 'Neck & Shoulders', labelHi: 'गर्दन और कंधे', icon: '💆‍♀️', descEn: 'Release trapped shoulder knots', descHi: 'कंधों और गर्दन की अकड़न से राहत' },
  { id: 'legs', labelEn: 'Leg Strength', labelHi: 'पैरों की ताकत', icon: '🚶‍♀️', descEn: 'Stamina for household pacing', descHi: 'घर के कामों के लिए मजबूती' },
  { id: 'flexibility', labelEn: 'Flexibility', labelHi: 'लचीलापन', icon: '🌸', descEn: 'Gentle morning mobility', descHi: 'सुबह का कोमल लचीलापन' },
  { id: 'stress', labelEn: 'Stress Relief', labelHi: 'तनाव मुक्ति', icon: '🕊️', descEn: 'Calming mind & body reset', descHi: 'मन और शरीर की शांति' },
  { id: 'fullbody', labelEn: 'Gentle Full Body', labelHi: 'सम्पूर्ण शरीर', icon: '✨', descEn: 'Restorative blood flow', descHi: 'रक्त संचार और ताजगी' },
  { id: 'balance', labelEn: 'Balance', labelHi: 'संतुलन', icon: '⚖️', descEn: 'Stability & steady posture', descHi: 'स्थिरता और सही मुद्रा' },
];

// Exercise Library with Visual Components and Step Demonstrations
const EXERCISES_DATA = [
  {
    id: 1,
    nameEn: 'Gentle Cat-Cow Stretch',
    nameHi: 'सीटेड कैट-काउ स्ट्रेच',
    concerns: ['back', 'flexibility'],
    duration: '2 minutes',
    durationSeconds: 120,
    difficultyEn: 'Gentle',
    difficultyHi: 'कोमल',
    shortInstructionEn: 'Sit tall and gently arch your spine forward, then curve softly backward.',
    shortInstructionHi: 'कुर्सी पर सीधे बैठें, धीरे से सीना आगे करें और फिर पीठ को पीछे घुमावदार करें।',
    VisualComponent: CatCowVisual,
    stepsEn: [
      { step: 1, text: 'Sit comfortably on a sturdy chair with feet flat on the floor.' },
      { step: 2, text: 'Inhale slowly and gently arch your chest forward with shoulders back.' },
      { step: 3, text: 'Exhale softly, rounding your spine and tucking your chin gently.' },
      { step: 4, text: 'Repeat smoothly 5 times with calm, slow breaths.' }
    ],
    stepsHi: [
      { step: 1, text: 'मजबूत कुर्सी पर दोनों पैर जमीन पर सीधा रखकर बैठें।' },
      { step: 2, text: 'सांस अंदर लेते हुए सीना आगे करें और कंधों को पीछे ले जाएं।' },
      { step: 3, text: 'सांस बाहर छोड़ते हुए पीठ को पीछे की ओर गोल घुमाएं।' },
      { step: 4, text: 'शांत सांसों के साथ इसे 5 बार धीरे-धीरे दोहराएं।' }
    ],
    safetyTipEn: 'Move only in a pain-free range. Never strain your neck.',
    safetyTipHi: 'केवल बिना दर्द के सहज सीमा में करें। गर्दन पर जोर न दें।'
  },
  {
    id: 2,
    nameEn: 'Seated Back Stretch & Twist',
    nameHi: 'सीटेड बैक ट्विस्ट स्ट्रेच',
    concerns: ['back', 'neck'],
    duration: '2 minutes',
    durationSeconds: 120,
    difficultyEn: 'Very Easy',
    difficultyHi: 'बहुत आसान',
    shortInstructionEn: 'Place one hand across to your knee and slowly look over your shoulder.',
    shortInstructionHi: 'एक हाथ उल्टे घुटने पर रखें और धीरे से कंधे के ऊपर से पीछे देखें।',
    VisualComponent: SeatedTwistVisual,
    stepsEn: [
      { step: 1, text: 'Sit tall on your chair with feet firmly grounded.' },
      { step: 2, text: 'Place right hand on left knee and left hand on chair behind you.' },
      { step: 3, text: 'Gently turn your torso and look softly over your left shoulder.' },
      { step: 4, text: 'Hold for 3 calm breaths, return slowly, and repeat on right side.' }
    ],
    stepsHi: [
      { step: 1, text: 'कुर्सी पर सीधे बैठें और पैर जमीन पर टिकाएं।' },
      { step: 2, text: 'दाहिना हाथ बाएं घुटने पर और बायां हाथ पीछे कुर्सी पर रखें।' },
      { step: 3, text: 'कमर को धीरे से घुमाएं और बाएं कंधे के ऊपर से देखें।' },
      { step: 4, text: '3 गहरी सांसों तक रुकें, फिर दूसरी तरफ दोहराएं।' }
    ],
    safetyTipEn: 'Do not force the twist. Keep breathing naturally.',
    safetyTipHi: 'कमर को झटके से न मोड़ें। सहज सांस लेते रहें।'
  },
  {
    id: 3,
    nameEn: 'Shoulder Rolls & Chest Opener',
    nameHi: 'शोल्डर रोल्स और चेस्ट ओपनर',
    concerns: ['neck', 'back', 'stress'],
    duration: '2 minutes',
    durationSeconds: 120,
    difficultyEn: 'Very Easy',
    difficultyHi: 'बहुत आसान',
    shortInstructionEn: 'Roll your shoulders in wide, soothing circles to release trapped tension.',
    shortInstructionHi: 'कंधों को गोल-गोल घुमाएं ताकि दिनभर की अकड़न दूर हो सके।',
    VisualComponent: ShoulderRollVisual,
    stepsEn: [
      { step: 1, text: 'Sit or stand tall with arms relaxed at your sides.' },
      { step: 2, text: 'Roll shoulders slowly up toward your ears and back down.' },
      { step: 3, text: 'Complete 5 gentle backward circles, then 5 forward circles.' },
      { step: 4, text: 'Lightly open your chest and take one deep, refreshing breath.' }
    ],
    stepsHi: [
      { step: 1, text: 'हाथों को ढीला छोड़कर आराम से सीधे बैठें।' },
      { step: 2, text: 'कंधों को कानों की तरफ ऊपर उठाएं और पीछे नीचे घुमाएं।' },
      { step: 3, text: '5 बार पीछे की तरफ और 5 बार आगे की तरफ गोल घुमाएं।' },
      { step: 4, text: 'सीना हल्का खोलें और एक गहरी ताज़ा सांस लें।' }
    ],
    safetyTipEn: 'Keep your jaw and neck soft and relaxed.',
    safetyTipHi: 'जबड़ा और गर्दन ढीली रखें।'
  },
  {
    id: 4,
    nameEn: 'Restorative Child’s Pose',
    nameHi: 'आरामदायक बालासन',
    concerns: ['back', 'stress', 'fullbody'],
    duration: '2 minutes',
    durationSeconds: 120,
    difficultyEn: 'Gentle',
    difficultyHi: 'कोमल',
    shortInstructionEn: 'Rest your torso over a soft cushion and let your whole spine relax.',
    shortInstructionHi: 'तकिये के सहारे आगे झुकें और पूरी पीठ को आराम करने दें।',
    VisualComponent: ChildsPoseVisual,
    stepsEn: [
      { step: 1, text: 'Kneel on a soft bed or sit comfortably folding forward over a pillow.' },
      { step: 2, text: 'Rest your forehead gently onto the pillow or support.' },
      { step: 3, text: 'Extend your arms softly and let your lower back expand.' },
      { step: 4, text: 'Stay here for 5 deep, peaceful breaths.' }
    ],
    stepsHi: [
      { step: 1, text: 'बिस्तर पर बैठें या तकिया गोद में रखकर आगे झुकें।' },
      { step: 2, text: 'माथे को तकिये पर धीरे से टिकाएं।' },
      { step: 3, text: 'हाथ आगे फैलाएं और कमर को पूरी तरह ढीला छोड़ दें।' },
      { step: 4, text: '5 गहरी शांत सांसों तक इसी स्थिति में रहें।' }
    ],
    safetyTipEn: 'Use a pillow under your chest for complete joint comfort.',
    safetyTipHi: 'आराम के लिए सीने के नीचे तकिया जरूर लगाएं।'
  },
  {
    id: 5,
    nameEn: 'Seated Leg Stretch & Knee Pump',
    nameHi: 'सीटेड लेग स्ट्रेच और नी पंप',
    concerns: ['knee', 'legs'],
    duration: '2 minutes',
    durationSeconds: 120,
    difficultyEn: 'Gentle',
    difficultyHi: 'कोमल',
    shortInstructionEn: 'Extend one leg parallel to the floor, hold for 3 seconds, and lower softly.',
    shortInstructionHi: 'कुर्सी पर बैठकर एक पैर सीधा आगे उठाएं, 3 सेकंड रोकें और नीचे रखें।',
    VisualComponent: KneeExtensionVisual,
    stepsEn: [
      { step: 1, text: 'Sit tall with your back comfortably supported against the chair.' },
      { step: 2, text: 'Slowly straighten one leg forward until comfortable.' },
      { step: 3, text: 'Hold for 3 seconds while gently flexing your toes toward you.' },
      { step: 4, text: 'Lower softly and repeat 5 times per leg.' }
    ],
    stepsHi: [
      { step: 1, text: 'कुर्सी पर पीठ टिकाकर सीधे बैठें।' },
      { step: 2, text: 'धीरे-धीरे एक पैर को सीधा आगे उठाएं।' },
      { step: 3, text: 'पंजों को अपनी ओर खींचते हुए 3 सेकंड रोकें।' },
      { step: 4, text: 'पैर नीचे रखें और दोनों पैरों से 5-5 बार करें।' }
    ],
    safetyTipEn: 'Never lock your knee; keep the movement smooth and light.',
    safetyTipHi: 'घुटने को झटके से सीधा न करें; गति धीमी रखें।'
  },
  {
    id: 6,
    nameEn: 'Gentle Ankle Circles & Pumps',
    nameHi: 'एंकल सर्कल्स और फुट पंप',
    concerns: ['knee', 'balance', 'legs'],
    duration: '2 minutes',
    durationSeconds: 120,
    difficultyEn: 'Very Easy',
    difficultyHi: 'बहुत आसान',
    shortInstructionEn: 'Rotate each foot in slow circles to boost blood circulation in legs.',
    shortInstructionHi: 'पैरों के पंजों को गोल-गोल घुमाएं जिससे पैरों में खून का बहाव बढ़े।',
    VisualComponent: AnkleCirclesVisual,
    stepsEn: [
      { step: 1, text: 'Sit comfortably and lift one foot slightly off the floor.' },
      { step: 2, text: 'Rotate your ankle slowly 5 times clockwise.' },
      { step: 3, text: 'Rotate 5 times counter-clockwise.' },
      { step: 4, text: 'Place feet flat and repeat with the other foot.' }
    ],
    stepsHi: [
      { step: 1, text: 'आराम से बैठें और एक पैर थोड़ा ऊपर उठाएं।' },
      { step: 2, text: 'टखने को 5 बार घड़ी की दिशा में गोल घुमाएं।' },
      { step: 3, text: 'फिर 5 बार उल्टी दिशा में गोल घुमाएं।' },
      { step: 4, text: 'दूसरे पैर से भी यही दोहराएं।' }
    ],
    safetyTipEn: 'Helps prevent leg swelling after prolonged standing in the kitchen.',
    safetyTipHi: 'किचन में देर तक खड़े रहने के बाद पैरों की सूजन कम करता है।'
  },
  {
    id: 7,
    nameEn: '4-7-8 Breathing & Neck Tilt',
    nameHi: '4-7-8 प्राणायाम और गर्दन व्यायाम',
    concerns: ['stress', 'neck'],
    duration: '3 minutes',
    durationSeconds: 180,
    difficultyEn: 'Gentle',
    difficultyHi: 'कोमल',
    shortInstructionEn: 'Inhale 4 seconds, hold 7 seconds, exhale 8 seconds with a soft head tilt.',
    shortInstructionHi: '4 सेकंड सांस भरें, 7 सेकंड रोकें, और 8 सेकंड में मुंह से बाहर छोड़ें।',
    VisualComponent: DeepBreathingVisual,
    stepsEn: [
      { step: 1, text: 'Sit upright, close your eyes lightly, and relax your shoulders.' },
      { step: 2, text: 'Inhale quietly through your nose for 4 seconds.' },
      { step: 3, text: 'Gently hold your breath for 7 seconds.' },
      { step: 4, text: 'Exhale softly through mouth for 8 seconds and tilt head gently.' }
    ],
    stepsHi: [
      { step: 1, text: 'सीधे बैठें, आँखें कोमलता से बंद करें और कंधे ढीले छोड़ें।' },
      { step: 2, text: 'नाक से 4 सेकंड तक धीरे-धीरे सांस अंदर लें।' },
      { step: 3, text: '7 सेकंड तक सांस को सहजता से रोकें।' },
      { step: 4, text: 'मुंह से 8 सेकंड में सांस बाहर छोड़ें और सिर हल्का झुकाएं।' }
    ],
    safetyTipEn: 'If holding for 7 seconds feels long, use a gentle 3-3-3 rhythm instead.',
    safetyTipHi: 'अगर 7 सेकंड ज्यादा लगे तो 3-3-3 की आसान गिनती अपनाएं।'
  },
  {
    id: 8,
    nameEn: 'Chair Sit-to-Stand Stability',
    nameHi: 'कुर्सी से उठने-बैठने का अभ्यास',
    concerns: ['legs', 'balance', 'fullbody'],
    duration: '3 minutes',
    durationSeconds: 180,
    difficultyEn: 'Gentle',
    difficultyHi: 'कोमल',
    shortInstructionEn: 'Push through your heels to stand up tall from your chair, then sit slowly.',
    shortInstructionHi: 'एड़ियों पर दबाव देकर कुर्सी से सीधे खड़े हों और फिर धीरे से बैठें।',
    VisualComponent: ChairSitToStandVisual,
    stepsEn: [
      { step: 1, text: 'Sit on a sturdy chair with feet flat and hip-width apart.' },
      { step: 2, text: 'Lean slightly forward and push through heels to stand upright.' },
      { step: 3, text: 'Stand tall for 2 seconds with eyes focused forward.' },
      { step: 4, text: 'Slowly bend your knees and sit back down with control. Repeat 5 times.' }
    ],
    stepsHi: [
      { step: 1, text: 'मजबूत कुर्सी पर दोनों पैर थोड़ा खोलकर बैठें।' },
      { step: 2, text: 'हल्का आगे झुकें और एड़ियों के बल सीधे खड़े हो जाएं।' },
      { step: 3, text: 'सामने देखते हुए 2 सेकंड सीधे खड़े रहें।' },
      { step: 4, text: 'घुटने मोड़कर धीरे से वापस बैठें। इसे 5 बार करें।' }
    ],
    safetyTipEn: 'Use chair armrests for support if needed for balance.',
    safetyTipHi: 'संतुलन के लिए कुर्सी के हत्थों का सहारा ले सकते हैं।'
  },
];

export default function ExercisesPage() {
  const { t, language } = useLanguage();
  const location = useLocation();
  const [selectedConcerns, setSelectedConcerns] = useState(['back', 'knee']);
  const [activeExercise, setActiveExercise] = useState(null);

  // Timer state for detail modal
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Read URL query parameter for category linking (e.g. from AI Assistant)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('category');
    if (cat) {
      if (cat.includes('knee')) setSelectedConcerns(['knee']);
      else if (cat.includes('back')) setSelectedConcerns(['back']);
      else if (cat.includes('neck') || cat.includes('shoulder')) setSelectedConcerns(['neck']);
      else if (cat.includes('stress')) setSelectedConcerns(['stress']);
      else if (cat.includes('leg')) setSelectedConcerns(['legs']);
    }
  }, [location.search]);

  // Toggle concern filter
  const toggleConcern = (concernId) => {
    setSelectedConcerns((prev) => {
      if (prev.includes(concernId)) {
        if (prev.length === 1) return prev; // Keep at least one
        return prev.filter((id) => id !== concernId);
      } else {
        return [...prev, concernId];
      }
    });
  };

  // Filter exercises
  const filteredExercises = EXERCISES_DATA.filter((ex) =>
    ex.concerns.some((c) => selectedConcerns.includes(c))
  );

  // Timer effect in modal
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const handleOpenExercise = (exercise) => {
    setActiveExercise(exercise);
    setTimerSeconds(exercise.durationSeconds);
    setIsTimerRunning(false);
  };

  const handleCloseModal = () => {
    setActiveExercise(null);
    setIsTimerRunning(false);
  };

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const isHi = language === 'hi';

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#29213A] tracking-tight">
            {t('exercisesTitle')}
          </h1>
          <p className="text-sm sm:text-base text-[#665E6D] mt-0.5">
            {t('exercisesSubtitle')}
          </p>
        </div>

        {/* Safe Wellness Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#F3DDEB] text-xs font-semibold text-[#6B246B] self-start sm:self-auto shadow-xs">
          <Shield className="w-3.5 h-3.5 text-[#D94693]" />
          <span>{t('exercisesGoalBadge')}</span>
        </div>
      </div>

      {/* Selectable Concern Visual Cards */}
      <div className="space-y-2">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#756D7A]">
            {t('exercisesSelectConcerns')}
          </h3>
          <span className="text-xs text-[#8C8494] font-medium">
            {t('exercisesSelectedCount', { count: selectedConcerns.length })}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CONCERNS.map((concern) => {
            const isSelected = selectedConcerns.includes(concern.id);
            return (
              <button
                key={concern.id}
                type="button"
                onClick={() => toggleConcern(concern.id)}
                className={`p-3.5 sm:p-4 rounded-3xl border text-left transition-all flex flex-col justify-between space-y-2 cursor-pointer ${
                  isSelected
                    ? 'bg-[#FAF0F5] border-[#D94693] shadow-soft scale-[1.02]'
                    : 'bg-white border-[#F3DDEB] hover:border-[#D94693]/50 hover:bg-[#FCF8FB]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-2xl">{concern.icon}</span>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isSelected
                        ? 'bg-[#D94693] text-white'
                        : 'border border-[#E2D2DE] bg-white text-transparent'
                    }`}
                  >
                    ✓
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-[#29213A]">
                    {isHi ? concern.labelHi : concern.labelEn}
                  </h4>
                  <p className="text-[11px] text-[#756D7A] leading-tight mt-0.5">
                    {isHi ? concern.descHi : concern.descEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* MANDATORY SAFETY DISCLAIMER BANNER */}
      <div className="p-3.5 sm:p-4 rounded-3xl bg-amber-50/90 border border-amber-200 text-xs text-amber-900 flex items-start gap-3 shadow-xs">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong className="font-bold">{t('exercisesSafetyTip')} </strong>
          <span className="leading-relaxed">{t('exercisesSafetyNotice')}</span>
        </div>
      </div>

      {/* VISUAL-FIRST EXERCISE CARDS GRID (STATIC ILLUSTRATION RESTORED) */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#756D7A]">
            {t('exercisesLibraryTitle', { count: filteredExercises.length })}
          </h3>
          <span className="text-xs text-[#6B246B] font-medium">
            {t('exercisesLibraryPacing')}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredExercises.map((exercise) => {
            const Visual = exercise.VisualComponent;
            const exName = isHi ? exercise.nameHi : exercise.nameEn;
            const exInstruction = isHi ? exercise.shortInstructionHi : exercise.shortInstructionEn;
            const exDiff = isHi ? exercise.difficultyHi : exercise.difficultyEn;

            return (
              <div
                key={exercise.id}
                className="bg-white rounded-3xl p-4 sm:p-5 border border-[#F3DDEB] shadow-card hover:shadow-soft hover:border-[#D94693]/50 transition-all flex flex-col justify-between space-y-3.5 group"
              >
                {/* 1. Large Visual Demonstration Illustration at top */}
                <div className="w-full overflow-hidden rounded-2xl border border-[#F3DDEB]/80 group-hover:scale-[1.02] transition-transform bg-[#FAF0F5]">
                  <Visual className="w-full h-44" />
                </div>

                {/* 2. Exercise Title & Badges */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#FAF0F5] text-[#6B246B] border border-[#F3DDEB]">
                      ⏱ {exercise.duration}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#EBF8F1] text-[#28844F]">
                      🌸 {exDiff}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm sm:text-base text-[#29213A] leading-tight">
                    {exName}
                  </h4>

                  {/* 3. Short plain-language instruction */}
                  <p className="text-xs text-[#756D7A] leading-relaxed line-clamp-2">
                    "{exInstruction}"
                  </p>
                </div>

                {/* 4. Large Accessible Action Button */}
                <button
                  type="button"
                  onClick={() => handleOpenExercise(exercise)}
                  className="w-full py-3 rounded-full bg-[#FAF0F5] hover:bg-[#D94693] text-[#6B246B] hover:text-white font-bold text-xs sm:text-sm border border-[#F3DDEB] hover:border-transparent transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>{t('exercisesViewBtn')}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* VISUAL DETAIL SCREEN / MODAL */}
      {activeExercise && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl sm:rounded-4xl border border-[#F3DDEB] shadow-2xl max-w-xl w-full p-6 sm:p-8 space-y-5 animate-scale-up my-auto">
            {/* Modal Top Header */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#F5E6F0]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#FAF0F5] text-[#6B246B] border border-[#F3DDEB]">
                    ⏱ {activeExercise.duration}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EBF8F1] text-[#28844F]">
                    🌸 {isHi ? activeExercise.difficultyHi : activeExercise.difficultyEn}
                  </span>
                </div>
                <h3 className="font-extrabold text-xl sm:text-2xl text-[#29213A]">
                  {isHi ? activeExercise.nameHi : activeExercise.nameEn}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="p-2 rounded-full text-[#756D7A] hover:bg-[#FAF0F5] transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* LARGE STATIC DEMONSTRATION IMAGE AT TOP */}
            <div className="rounded-3xl overflow-hidden border-2 border-[#F3DDEB] shadow-card bg-[#FAF0F5]">
              {React.createElement(activeExercise.VisualComponent, { className: "w-full h-52 sm:h-56" })}
            </div>

            {/* Timer Controller Bar */}
            <div className="p-4 rounded-2xl bg-[#FAF0F5] border border-[#F3DDEB] flex items-center justify-between">
              <div>
                <span className="text-2xl sm:text-3xl font-extrabold text-[#D94693] font-mono">
                  {formatTimer(timerSeconds)}
                </span>
                <p className="text-[11px] text-[#756D7A] font-medium">
                  {isTimerRunning ? (isHi ? 'व्यायाम जारी है... कोमल गति रखें' : 'Exercise in progress... Move gently') : (isHi ? 'शुरू करने के लिए तैयार' : 'Ready to begin')}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white text-xs sm:text-sm font-bold shadow-soft transition-all cursor-pointer"
                >
                  {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isTimerRunning ? t('pause') : t('start')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsTimerRunning(false);
                    setTimerSeconds(activeExercise.durationSeconds);
                  }}
                  className="p-2.5 rounded-full bg-white hover:bg-[#FAF0F5] text-[#756D7A] border border-[#F3DDEB] cursor-pointer"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* STEP-BY-STEP DEMONSTRATION WITH BADGES */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#756D7A]">
                {t('exercisesStepsTitle')}
              </h4>

              <div className="space-y-2.5">
                {(isHi ? activeExercise.stepsHi : activeExercise.stepsEn).map((s, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-2xl bg-white border border-[#F3DDEB] flex items-center gap-3.5 shadow-xs"
                  >
                    <StepIllustrationBadge stepNumber={s.step} />
                    <div className="flex-1">
                      <span className="text-xs font-bold text-[#D94693] block">
                        {t('step')} {s.step}
                      </span>
                      <p className="text-xs sm:text-sm font-medium text-[#29213A] leading-snug">
                        "{s.text}"
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety Tip in Modal */}
            <div className="p-3.5 rounded-2xl bg-amber-50/90 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong className="font-bold">{t('exercisesSafetyTip')} </strong>
                <span>{isHi ? activeExercise.safetyTipHi : activeExercise.safetyTipEn} {t('exercisesSafetyNotice')}</span>
              </div>
            </div>

            {/* Done Button */}
            <button
              type="button"
              onClick={handleCloseModal}
              className="w-full py-3.5 rounded-full bg-[#D94693] hover:bg-[#BF2676] text-white font-bold text-sm shadow-soft transition-all cursor-pointer"
            >
              {t('exercisesDoneBtn')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
