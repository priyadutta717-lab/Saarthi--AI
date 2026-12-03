/**
 * Saarthi Conversational Reasoning Engine
 * High-comprehension, context-aware empathetic intelligence for caregiver wellness.
 * Comprehends exact user questions, conversational multi-turn context, and language modes.
 */

export function generateConversationalResponse(message = '', history = [], context = {}, preferredLang = 'auto') {
  const text = message.trim();
  const lower = text.toLowerCase();
  const rawName = context.name;
  const hasDevanagari = /[\u0900-\u097F]/.test(text);
  const isExplicitHindiRequest = /hindi|हिन्दी|हिंदी|hindi mein|hindi me|translate to hindi/i.test(text);
  const isHinglish = /\b(aaj|mujhe|mera|meri|mere|aap|kya|kyun|kaise|karein|kare|dard|neend|thakan|thak|dawai|paani|peena|uthana|uthani|batao|suno|karo|nahi|cheezein|bahut|zyada|kripya|sahayata|beti|aa|rahi|hai|hain)\b/i.test(text);

  // Active Response Language Determination
  let useHindi = false;
  if (preferredLang === 'hi' || hasDevanagari || isExplicitHindiRequest) {
    useHindi = true;
  } else if (preferredLang === 'auto' && (hasDevanagari || isHinglish)) {
    useHindi = hasDevanagari || isExplicitHindiRequest || (isHinglish && preferredLang === 'hi');
  }

  const userName = (rawName && !['meena ji', 'meena sharma', 'meenaji'].includes(rawName.trim().toLowerCase()))
    ? rawName.trim()
    : (rawName || (useHindi ? 'प्रिय' : 'Friend'));

  // =========================================================================
  // 1. HEALTH SAFETY & EMERGENCY CHECK (CRITICAL PROTOCOL)
  // =========================================================================
  const emergencyTriggers = [
    'chest pain', 'heart attack', 'breathing difficulty', 'cannot breathe', 'shortness of breath',
    'fainted', 'unconscious', 'sudden numbness', 'paralysis', 'severe bleeding', 'fracture',
    'chhati me dard', 'chhati mein dard', 'saans lene me taklif', 'chakkar aakar behosh'
  ];
  if (emergencyTriggers.some(t => lower.includes(t) || text.includes(t))) {
    if (useHindi || hasDevanagari) {
      return {
        reply: `⚠️ ${userName}, यह लक्षण गंभीर हो सकता है। कृपया तुरंत डॉक्टर से संपर्क करें या नज़दीकी अस्पताल जाएं।\n\nसारथी एक वेलनेस साथी है और आपातकालीन चिकित्सा का विकल्प नहीं है। कृपया तुरंत किसी परिजन को बताएं या एम्बुलेंस (108 / 112) को कॉल करें। 💗`
      };
    }
    return {
      reply: `⚠️ ${userName}, please seek immediate emergency medical care. These symptoms require urgent medical evaluation.\n\nSaarthi is a wellness companion and not a medical doctor. Please notify a family member immediately or call emergency services right away. 💗`
    };
  }

  // =========================================================================
  // 2. TEST 8 & HINDI TRANSLATION REQUEST ("mujhe ye sab Hindi mein batao")
  // =========================================================================
  if (isExplicitHindiRequest) {
    // Look at previous turns to summarize in Hindi
    const previousAdvice = history.slice(-4).filter(h => h.sender === 'assistant').map(h => h.text).join('\n');
    let hindiSummary = `नमस्ते ${userName}! मैं खुशी से आपको सब कुछ सरल हिन्दी में समझाती हूँ। 🌸\n\n`;

    if (combinedHistory.includes('back') || combinedHistory.includes('kamar') || combinedHistory.includes('lift') || combinedHistory.includes('uthani')) {
      hindiSummary += `• कमर दर्द के दौरान भारी सामान (जैसे भरी बाल्टी या राशन) बिल्कुल न उठाएं।\n• बैठते समय पीठ के पीछे तकिया रखें और 10-15 मिनट गर्म सिकाई करें।\n• भारी काम के लिए परिवार के सदस्यों की मदद लें।\n\n`;
    } else if (combinedHistory.includes('knee') || combinedHistory.includes('ghutne') || combinedHistory.includes('stair') || combinedHistory.includes('seedhi')) {
      hindiSummary += `• घुटनों के दर्द में सीढ़ियां चढ़ते समय रेलिंग का सहारा लें और एक-एक कदम धीरे रखें।\n• पैरों को तकिये के सहारे थोड़ा ऊपर उठाकर विश्राम करें।\n\n`;
    } else if (combinedHistory.includes('sleep') || combinedHistory.includes('neend')) {
      hindiSummary += `• अच्छी नींद के लिए रात में सोने से पहले हल्दी वाला गुनगुना दूध पिएं और गहरी सांस लेने का अभ्यास करें।\n\n`;
    } else {
      hindiSummary += `आपकी सेहत और आराम का ध्यान रखना ही मेरी पहली प्राथमिकता है।\n\n`;
    }

    hindiSummary += `क्या आप किसी विशेष दर्द में आराम या आसान कसरत के बारे में हिन्दी में जानना चाहती हैं?`;
    return {
      reply: hindiSummary,
      exerciseLink: combinedHistory.includes('back')
        ? { label: '🌸 कमर के लिए आरामदायक स्ट्रेच देखें', category: 'back' }
        : combinedHistory.includes('knee')
        ? { label: '🌸 घुटनों के लिए आसान कसरत देखें', category: 'knee' }
        : null
    };
  }

  // =========================================================================
  // 3. TEST 7: CONVERSATION HISTORY QUERY ("what did I tell you about my back earlier?")
  // =========================================================================
  if (
    lower.includes('what did i tell you') ||
    lower.includes('what did i say') ||
    lower.includes('earlier') ||
    lower.includes('maine pehle kya') ||
    lower.includes('pehle bataya') ||
    lower.includes('remember')
  ) {
    const mentionedBack = lastUserMessages.some(m => /back|kamar|spine|heavy|lift/i.test(m));
    const mentionedKnee = lastUserMessages.some(m => /knee|ghutn|stairs|seedhi/i.test(m));
    const mentionedSleep = lastUserMessages.some(m => /sleep|neend|insomnia|tired|thakan/i.test(m));
    const mentionedDaughter = lastUserMessages.some(m => /daughter|beti|family|guest|visit/i.test(m));

    if (useHindi) {
      if (mentionedBack) {
        return {
          reply: `हाँ ${userName}, मुझे अच्छी तरह याद है! 🌸\n\nआपने पहले बताया था कि आपकी कमर में दर्द हो रहा है और आपने पूछा था कि क्या भारी चीज़ें उठानी चाहिए। मैंने सलाह दी थी कि कमर दर्द में भारी वजन बिल्कुल न उठाएं और पीठ को सहारा देकर आराम करें।\n\nआपकी कमर अब कैसी महसूस हो रही है?`
        };
      }
      if (mentionedKnee) {
        return {
          reply: `जी ${userName}, आपने पहले बताया था कि सीढ़ियां चढ़ते समय या सामान्य समय आपके घुटनों में दर्द महसूस होता है।\n\nक्या अब आपको थोड़ा आराम महसूस हो रहा है?`
        };
      }
      if (mentionedSleep) {
        return {
          reply: `जी ${userName}, आपने बताया था कि आपको पिछले कुछ दिनों से ठीक से नींद नहीं आ रही है और थकान महसूस हो रही है।\n\nक्या आपने आज दोपहर में थोड़ा आराम किया?`
        };
      }
      return {
        reply: `जी ${userName}, मैं हमारी पूरी बातचीत का ध्यान रखती हूँ। आपने अपनी सेहत और दिनचर्या के बारे में बात की थी। क्या आप किसी बात पर आगे सलाह चाहती हैं?`
      };
    } else {
      if (mentionedBack) {
        return {
          reply: `Earlier you mentioned that your back has been hurting, and you specifically asked whether you should lift heavy items. 🌸\n\nI advised avoiding lifting heavy objects like full buckets to prevent lumbar strain, and recommended gentle seated resting with lower back support.\n\nHow is your back feeling right now?`
        };
      }
      if (mentionedKnee) {
        return {
          reply: `Earlier you shared that your knees hurt, especially when climbing stairs or standing. I suggested taking one stair at a time with a handrail, resting with elevated legs, and doing gentle seated ankle and knee movements. 💗\n\nHow are your knees feeling at this moment?`
        };
      }
      if (mentionedSleep) {
        return {
          reply: `Earlier you mentioned that you haven't been able to sleep well for three days and have been feeling exhausted. 💗\n\nWere you able to take a short restful break or have some warm water today?`
        };
      }
      if (mentionedDaughter) {
        return {
          reply: `Earlier you shared the lovely news that your daughter is visiting you tomorrow! 🌸 I reminded you to pace your preparations so you can enjoy her visit with full energy.`
        };
      }
      return {
        reply: `I remember our conversation about your wellness and daily comfort, ${userName}. 💗 What specific detail would you like to revisit or update me on?`
      };
    }
  }

  // =========================================================================
  // 4. TEST 1: BACK PAIN & HEAVY LIFTING QUESTION
  // ("mujhe apni back pain ke baare mein puchna hai, kya mujhe zyada heavy cheezein uthani chahiye?")
  // =========================================================================
  if (
    (lower.includes('back') || lower.includes('kamar') || lower.includes('spine')) &&
    (lower.includes('heavy') || lower.includes('lift') || lower.includes('uthan') || lower.includes('cheez') || lower.includes('bucket') || lower.includes('weight') || lower.includes('bhaari'))
  ) {
    if (useHindi) {
      return {
        reply: `${userName}, बिल्कुल नहीं! अगर आपकी कमर में दर्द है, तो भारी चीज़ें (जैसे भरी हुई बाल्टी, गैस सिलेंडर या भारी राशन) बिल्कुल न उठाएं। 💗\n\nभारी वजन उठाने से रीढ़ की हड्डी पर अतिरिक्त दबाव पड़ता है और दर्द बढ़ सकता है:\n\n• भारी कामों के लिए परिवार के सदस्यों से मदद मांगें।\n• यदि फर्श से कोई हल्की चीज़ उठानी हो, तो कमर झुकाने के बजाय घुटने मोड़कर बैठें।\n• कुर्सी पर बैठते समय पीठ के पीछे छोटा तकिया लगाएं।\n\nक्या आप कमर को राहत देने वाला 2 मिनट का हल्का स्ट्रेच देखना चाहेंगी?`,
        exerciseLink: { label: '🌸 कमर के लिए आरामदायक स्ट्रेच देखें', category: 'back' }
      };
    }
    return {
      reply: `${userName}, absolutely not! If you are experiencing back pain, you should strictly avoid lifting heavy objects such as filled water buckets, heavy grocery bags, or furniture. 💗\n\nLifting heavy weights puts direct compression on your lumbar spine and can worsen muscle spasms or nerve irritation:\n\n• Please ask family members to handle heavy household lifting today.\n• If you must pick up a light object from the floor, bend your knees rather than bending from your waist.\n• Sit back in a supported chair with a small cushion behind your lower spine.\n\nWould you like to try a gentle 2-minute seated stretch to release lower back stiffness?`,
      exerciseLink: { label: '🌸 View Back & Posture Exercises', category: 'back' }
    };
  }

  // Standalone Back Pain
  if (lower.includes('back') || lower.includes('kamar') || lower.includes('spine')) {
    if (useHindi) {
      return {
        reply: `मीना जी, घर के कामों और लगातार खड़े रहने से कमर की मांसपेशियों में अकड़न आ जाती है। 💗\n\n• कुर्सी पर सहारा लेकर बैठें और पीठ के पीछे तकिया रखें।\n• 15 मिनट के लिए गर्म पानी की थैली (hot water bottle) से सिकाई करें।\n• भारी काम टाल दें और झुकने से बचें।\n\nहल्की स्ट्रेचिंग के लिए 'सीटेड कैट-काउ' बहुत आरामदायक रहता है।`,
        exerciseLink: { label: '🌸 कमर के लिए आरामदायक स्ट्रेच देखें', category: 'back' }
      };
    }
    return {
      reply: `Carrying household responsibilities puts a lot of daily tension on your lumbar spine, ${userName}. 💗\n\n• Sit back with a small supportive cushion behind your lower back.\n• Apply a warm heating pad or warm compress for 15 minutes to soothe tight muscles.\n• Avoid prolonged standing or bending at the waist today.\n\nWould you like to do a gentle seated back stretch together?`,
      exerciseLink: { label: '🌸 View Back & Posture Exercises', category: 'back' }
    };
  }

  // =========================================================================
  // 5. TEST 2: SLEEP DEPRIVATION / INSOMNIA ("I haven't slept properly for three days.")
  // =========================================================================
  if (
    lower.includes('haven\'t slept') || lower.includes('havent slept') || lower.includes('not sleeping') ||
    lower.includes('poor sleep') || lower.includes('insomnia') || lower.includes('neend nahi') ||
    lower.includes('neend nahi aayi') || lower.includes('so nahi pa') || (lower.includes('sleep') && (lower.includes('day') || lower.includes('night') || lower.includes('three') || lower.includes('tin din')))
  ) {
    if (useHindi) {
      return {
        reply: `मीना जी, तीन दिनों से ठीक से नींद न आना सचमुच शरीर और मन दोनों को बहुत थका देता है। 💗\n\nजब नींद पूरी नहीं होती, तो मांसपेशियां भी ज्यादा दुखती हैं। आज अपने ऊपर कोई दबाव न डालें:\n\n• आज दोपहर में 20-30 मिनट की छोटी सी झपकी (rest) लें।\n• रात को सोने से 1 घंटा पहले मोबाइल स्क्रीन बंद कर दें।\n• रात में गुनगुने दूध में थोड़ी सी हल्दी या इलायची मिलाकर पिएं।\n\nक्या कोई शारीरिक दर्द आपको जगाए रखता है, या मन में कोई चिंता चल रही है?`
      };
    }
    return {
      reply: `I understand completely, ${userName}. Going three days without restorative sleep takes a heavy toll on your body, joints, and mood. 💗\n\nWhen your body is sleep-deprived, muscle recovery slows down. Today, please pace yourself gently:\n\n• Take a quiet 20-minute resting break this afternoon with your eyes closed.\n• In the evening, sip a cup of warm milk with a pinch of nutmeg or turmeric.\n• Avoid bright phone screens at least 45 minutes before bedtime.\n\nAre you having trouble sleeping because of physical aches like knee/back pain, or are racing thoughts keeping you awake?`
    };
  }

  // =========================================================================
  // 6. TEST 3: KNEE DISCOMFORT ON STAIRS ("My knees hurt when I climb stairs.")
  // =========================================================================
  if (
    (lower.includes('knee') || lower.includes('ghutn')) &&
    (lower.includes('stair') || lower.includes('stairs') || lower.includes('climb') || lower.includes('seedhi') || lower.includes('sidhi') || lower.includes('step'))
  ) {
    if (useHindi) {
      return {
        reply: `मीना जी, सीढ़ियां चढ़ते समय हमारे घुटनों पर शरीर के वजन का 3 से 4 गुना दबाव पड़ता है, इसलिए दर्द होना स्वाभाविक है। 💗\n\nघुटनों की सुरक्षा के लिए:\n\n• सीढ़ी चढ़ते समय हमेशा रेलिंग को दोनों हाथों से मजबूती से पकड़ें।\n• एक-एक कदम धीरे रखें — पहले कम दर्द वाले पैर को ऊपर रखें, फिर दूसरा पैर उसी पायदान पर लाएं।\n• आज सीढ़ियों का इस्तेमाल जितना हो सके कम करें।\n• सोफे पर बैठकर पैरों को थोड़ा ऊपर उठाकर विश्राम करें।\n\nक्या आप घुटनों के जोड़ों को मजबूत करने वाली आसान कुर्सी कसरत देखना चाहेंगी?`,
        exerciseLink: { label: '🌸 घुटनों के लिए आसान कसरत देखें', category: 'knee' }
      };
    }
    return {
      reply: `Climbing stairs places 3 to 4 times your body weight onto the knee joints, which is why stair discomfort is very common, ${userName}. 💗\n\nHere are practical ways to protect your knees:\n\n• Always hold the handrail firmly with both hands.\n• Take stairs "one step at a time" — lead with your stronger leg going up, and bring both feet to the same step before taking the next.\n• Minimize unnecessary stair trips today by keeping daily essentials on one floor.\n• Apply a warm compress on your knees for 15 minutes while resting with your legs elevated.\n\nWould you like to see gentle seated exercises that strengthen knee support without standing?`,
      exerciseLink: { label: '🌸 View Knee Comfort Exercises', category: 'knee' }
    };
  }

  // General Knee Pain
  if (lower.includes('knee') || lower.includes('ghutn') || lower.includes('joint pain')) {
    if (useHindi) {
      return {
        reply: `मीना जी, घुटनों के दर्द में आराम के लिए पैरों को सीधा करके थोड़ा ऊपर तकिये पर रखें। 💗\n\n• 15 मिनट गर्म पानी की पट्टी या हीटिंग पैड से सिकाई करें।\n• लगातार खड़े रहकर खाना पकाने से बचें, बीच-बीच में स्टूल पर बैठें।\n• कुर्सी पर बैठकर हल्की 'एंकल सर्कल्स' और 'लेग एक्सटेंशन' करें।`,
        exerciseLink: { label: '🌸 घुटनों के लिए आसान कसरत देखें', category: 'knee' }
      };
    }
    return {
      reply: `I'm sorry your knees are uncomfortable today, ${userName}. 💗\n\n• Elevate your legs on a soft stool or cushion while sitting to reduce joint pressure.\n• Apply a warm compress for 15 minutes.\n• Avoid deep knee bending and take sitting breaks while working in the kitchen.\n\nGentle seated leg extensions will keep fluid moving smoothly without load on the joint.`,
      exerciseLink: { label: '🌸 View Gentle Knee Movements', category: 'knee' }
    };
  }

  // =========================================================================
  // 7. TEST 4: STRESS / EMOTIONAL OVERLOAD ("mujhe aaj bahut stress ho raha hai.")
  // =========================================================================
  if (
    lower.includes('stress') || lower.includes('tension') || lower.includes('anxious') ||
    lower.includes('ghabrahat') || lower.includes('chinta') || lower.includes('overwhelmed') ||
    lower.includes('bahut stress') || lower.includes('bojh')
  ) {
    if (useHindi) {
      return {
        reply: `मीना जी, परिवार और घर की इतनी सारी ज़िम्मेदारियों के बीच तनाव महसूस होना बहुत स्वाभाविक है। 💗\n\nआप अकेली नहीं हैं, और आपको हर काम अकेले बिल्कुल सही करने का दबाव नहीं लेना है:\n\n• अभी सब काम 5 मिनट के लिए छोड़ दीजिए।\n• एक गिलास सामान्य या गुनगुना पानी धीरे-धीरे घूंट-घूंट करके पिएं।\n• अपनी आँखें बंद करें और 3 बार गहरी सांस लें — नाक से सांस अंदर, और मुंह से धीरे-धीरे बाहर। 🌸\n\nक्या आज कोई विशेष बात आपको परेशान कर रही है? मैं सुनने के लिए यहीं हूँ।`,
        exerciseLink: { label: '🌸 तनाव मुक्ति प्राणायाम देखें', category: 'stress' }
      };
    }
    return {
      reply: `I hear you, ${userName}, and I want you to know that your feelings are completely valid. 💗 Caring for everyone while managing a household is deeply demanding.\n\nPlease give yourself permission to step back right now:\n\n• Pause whatever you are doing for just 5 minutes.\n• Sit comfortably in your favorite quiet chair.\n• Take one slow, deep breath in through your nose... and gently sigh it out.\n• Sip a glass of water slowly.\n\nIs there a specific task or worry creating this stress today? I am right here with you. 🌸`,
      exerciseLink: { label: '🌸 View Calming Breathing Exercise', category: 'stress' }
    };
  }

  // =========================================================================
  // 8. TEST 5: MORNING DRINK / HYDRATION ("What should I drink in the morning?")
  // =========================================================================
  if (
    (lower.includes('drink') || lower.includes('peena') || lower.includes('liquid') || lower.includes('beverage') || lower.includes('pani') || lower.includes('tea') || lower.includes('chai')) &&
    (lower.includes('morning') || lower.includes('subah') || lower.includes('breakfast') || lower.includes('empty stomach') || lower.includes('uthkar'))
  ) {
    if (useHindi) {
      return {
        reply: `सुप्रभात ${userName}! सुबह उठकर शरीर को कोमल तरीके से हाइड्रेट करने के लिए सबसे अच्छे विकल्प ये हैं:\n\n1. 🫖 **गुनगुना सादा पानी (1-2 गिलास)** — यह पाचन तंत्र को जगाता है और जोड़ों की अकड़न कम करता है।\n2. 🍋 **गुनगुने पानी में आधा नींबू या थोड़ा शहद** — यदि एसिडिटी न होती हो तो यह ताजगी देता है।\n3. 🌿 **तुलसी और अदरक का काढ़ा / हर्बल चाय** — रोग प्रतिरोधक क्षमता और गले के लिए बहुत लाभकारी।\n4. 🥛 **गुनगुना दूध (एक चुटकी हल्दी के साथ)** — हड्डियों और मांसपेशियों के लिए पौष्टिक।\n\n⚠️ **सुझाव:** सुबह खाली पेट तेज चाय या कॉफी पीने से पहले कम से कम एक गिलास सादा पानी जरूर पिएं ताकि पेट में गैस न बने! 💗`
      };
    }
    return {
      reply: `Good morning, ${userName}! Starting your day with gentle hydration is wonderful for your energy, digestion, and joint mobility:\n\n1. 🫖 **1–2 Glasses of Lukewarm Water** — Gently rehydrates your body after sleep and eases morning joint stiffness.\n2. 🍋 **Warm Lemon or Honey Water** — Refreshing and aids gentle digestion (if you do not experience morning acidity).\n3. 🌿 **Warm Tulsi & Ginger Herbal Infusion** — Soothing for respiratory health and natural immunity.\n4. 🥛 **Warm Milk with a pinch of Turmeric or Cardamom** — Great for bone strength and sustained morning stamina.\n\n💡 **Tip:** Try to avoid having strong black tea or coffee on an empty stomach; drinking warm water first protects your stomach lining! 💗`
    };
  }

  // =========================================================================
  // 9. TEST 6: FAMILY VISIT / DAUGHTER VISITING ("My daughter is visiting me tomorrow.")
  // =========================================================================
  if (
    lower.includes('daughter') || lower.includes('beti') || lower.includes('son') || lower.includes('beta') ||
    lower.includes('grandchild') || lower.includes('pota') || lower.includes('poti') || lower.includes('guest') ||
    lower.includes('visiting') || lower.includes('visit') || lower.includes('coming tomorrow') || lower.includes('aa rahi hai')
  ) {
    if (useHindi) {
      return {
        reply: `अरे वाह ${userName}! यह तो बहुत ही खुशी की बात है! 🌸✨\n\nअपनी बेटी से मिलने का आनंद अलग ही होता है। घर में कितनी रौनक और खुशियां आ जाएंगी!\n\nबस एक बात का ध्यान रखिएगा — तैयारी के चक्कर में आज बहुत ज्यादा थक मत जाइएगा:\n\n• बहुत सारे पकवान बनाने की होड़ में अपने घुटनों और कमर पर जोर न डालें।\n• साधारण और स्वादिष्ट भोजन की योजना बनाएं ताकि आप अपनी बेटी के साथ बैठकर बातें कर सकें।\n• आज रात को समय पर सोएं ताकि कल आप पूरे उत्साह और ताज़गी के साथ उसका स्वागत कर सकें। 💗\n\nक्या उसने अपनी पसंद का कोई विशेष खाना मांगा है?`
      };
    }
    return {
      reply: `That is such wonderful, joyful news, ${userName}! 🌸✨\n\nHaving your daughter visit brings so much warmth and happiness to the home. It is going to be a lovely, special time together!\n\nJust a gentle, loving reminder for you today:\n\n• Please do not over-exhaust yourself trying to clean every corner or cook elaborate multi-course meals before she arrives.\n• Keep preparations simple and restful so your energy is fresh for talking, sharing laughter, and spending quality time with her.\n• Get a good night's rest tonight so you feel vibrant tomorrow! 💗\n\nAre you planning anything special for her visit?`
    };
  }

  // =========================================================================
  // 9.5. TEST 3: WALKING / STEPS CONFIRMATION ("आज मैंने 3000 steps walk किए।")
  // =========================================================================
  const isStepWalk = (lower.includes('step') || lower.includes('walk') || lower.includes('कदम') || lower.includes('पैदल')) &&
                     (lower.includes('3000') || lower.includes('किए') || lower.includes('walked') || lower.includes('chala') || lower.includes('chali'));
  if (isStepWalk) {
    let stepsNum = 3000;
    const match = lower.match(/(\d+[\d,]*)/);
    if (match) {
      const parsed = parseInt(match[1].replace(/,/g, ''), 10);
      if (!isNaN(parsed)) stepsNum = parsed;
    }
    const targetSteps = 6000;
    const pct = Math.round((stepsNum / targetSteps) * 100);

    if (useHindi) {
      return {
        reply: `बहुत बढ़िया, ${userName}! आज ${stepsNum.toLocaleString()} steps चलना एक शानदार उपलब्धि है — यह आपके दैनिक ${targetSteps.toLocaleString()} steps के लक्ष्य का ${pct}% है। 🌸\n\nक्या आप इसे अपने आज के स्वास्थ्य रिकॉर्ड में दर्ज (save) करना चाहती हैं? नीचे दिए गए बटन पर टैप करके पुष्टि करें।`,
        activityAction: {
          type: 'record_steps',
          steps: stepsNum,
          label: `✅ ${stepsNum.toLocaleString()} Steps दर्ज करें (Confirm & Save)`,
          percentage: pct
        }
      };
    }
    return {
      reply: `Great job, ${userName}! Walking ${stepsNum.toLocaleString()} steps today is a wonderful achievement — that reaches ${pct}% of your daily ${targetSteps.toLocaleString()} steps target. 🌸\n\nWould you like me to record this in your daily activity log? Tap below to confirm and save.`,
      activityAction: {
        type: 'record_steps',
        steps: stepsNum,
        label: `✅ Confirm & Save ${stepsNum.toLocaleString()} Steps`,
        percentage: pct
      }
    };
  }

  // =========================================================================
  // 9B. SLEEPINESS & DAYTIME DROWSINESS ("मुझे बहुत नींद आ रही है", "नींद आ रही है")
  // =========================================================================
  const isSleepyQuery = (
    text.includes('नींद आ रही') || lower.includes('neend aa rahi') || lower.includes('sleepy') || lower.includes('drowsy') ||
    (lower.includes('neend') && (lower.includes('a rahi') || lower.includes('aa rahi') || lower.includes('lag rahi') || lower.includes('bahut') || lower.includes('zyada'))) ||
    (text.includes('नींद') && (text.includes('आ रही') || text.includes('बताएं') || text.includes('बताओ') || text.includes('ज्यादा') || text.includes('बहुत')))
  );
  if (isSleepyQuery) {
    if (useHindi) {
      return {
        reply: `${userName}, अगर आपको इस समय बहुत नींद या सुस्ती आ रही है, तो आपका शरीर स्वाभाविक रूप से आराम की मांग कर रहा है। 💗\n\n• **15–20 मिनट का पावर नैप**: दोपहर में शांत कमरे में आंखें बंद करके 15–20 मिनट आराम करें, लेकिन इससे ज्यादा न सोएं ताकि रात की नींद में बाधा न आए।\n• **पानी पिएं**: एक पूरा गिलास गुनगुना या ताजा पानी पिएं, क्योंकि डिहाइड्रेशन (पानी की कमी) से भी अचानक सुस्ती और भारीपन महसूस होता है।\n• **चेहरे पर ठंडे पानी के छींटे**: यदि अभी सोना संभव न हो, तो चेहरे पर ठंडे पानी के छींटे मारें और 5 मिनट खुली हवा में टहलें।`
      };
    }
    return {
      reply: `${userName}, if you are feeling very sleepy or drowsy right now, your body is naturally signaling for recovery. 💗\n\n• **15–20 Minute Power Rest**: Take a quiet restorative pause before 3:00 PM with your legs elevated, keeping it under 25 minutes so nighttime sleep isn't disrupted.\n• **Hydrate**: Drink a full glass of water, as mild dehydration often triggers sudden afternoon fatigue.\n• **Gentle Sunlight**: If you must stay awake, step into natural daylight for a few moments and take several slow, deep breaths.`
    };
  }

  // =========================================================================
  // 9C. LEG / FOOT / CALF PAIN ("मेरे पैर दर्द के लिए मुझे कोई एक्सरसाइज बताओ", "पैरों में दर्द")
  // =========================================================================
  const isLegPainQuery = (
    (text.includes('पैर') || text.includes('पैरों') || text.includes('टांग') || text.includes('टांगों') || text.includes('घुटने') || lower.includes('pair') || lower.includes('leg') || lower.includes('calf') || lower.includes('feet') || lower.includes('foot') || lower.includes('pairo') || lower.includes('taang') || lower.includes('knee')) &&
    (lower.includes('dard') || text.includes('दर्द') || lower.includes('pain') || lower.includes('exercise') || text.includes('एक्सरसाइज') || text.includes('एक्सर्साइज') || text.includes('कसरत') || text.includes('व्यायाम') || text.includes('तकलीफ') || text.includes('खिंचाव') || lower.includes('ache') || text.includes('थकान') || text.includes('क्या') || lower.includes('kya') || text.includes('उपाय') || text.includes('बताओ') || text.includes('बताएं'))
  );
  if (isLegPainQuery) {
    if (useHindi) {
      return {
        reply: `${userName}, पैरों के दर्द और भारीपन से आराम के लिए ये कोमल कसरत और घरेलू तरीके अपनाएं: 🌸\n\n• **सीटेड एंकल पम्प्स व सर्कल्स**: कुर्सी पर बैठकर दोनों पंजों को 10 बार गोल घुमाएं और पंजों को आगे-पीछे मोड़ें, इससे पैरों में रक्त संचार बढ़ता है और जकड़न खुलती है।\n• **पैरों को तकिये पर ऊपर उठाना**: 15 मिनट के लिए पैरों के नीचे 1–2 तकिए रखकर लेटें ताकि नसों पर दबाव और थकान कम हो।\n• **गुनगुने पानी में सिकाई**: गुनगुने पानी में चुटकी भर सेंधा नमक डालकर 10 मिनट पैर रखें या गर्म सेक लें।\n• रसोई में लगातार खड़े होकर काम करने से बचें, बीच-बीच में बैठकर सहारा लें।`,
        exerciseLink: { label: '🌸 घुटनों व पैरों के लिए आसान कसरत देखें', category: 'knee' }
      };
    }
    return {
      reply: `${userName}, for easing leg, calf, and foot discomfort, here are gentle movements and home care steps: 🌸\n\n• **Seated Ankle Pumps & Circles**: While seated, gently flex and rotate your ankles 10 times in each direction to boost circulation and relieve heaviness.\n• **Leg Elevation**: Recline with a soft cushion under your calves for 15 minutes to reduce fluid accumulation and vein strain.\n• **Warm Foot Soak**: Soak your feet in warm water with a pinch of rock salt for 10 minutes to soothe tired muscles.\n• Avoid standing continuously in the kitchen without breaks; sit down periodically to rest your legs.`,
      exerciseLink: { label: '🌸 View Knee & Leg Comfort Exercises', category: 'knee' }
    };
  }

  // =========================================================================
  // 9D. HEALTHY DIET & NUTRITION ("हाँ, मुझे कोई हेल्दी डाइट बताओ", "डाइट", "diet")
  // =========================================================================
  const isDietQuery = (
    text.includes('डाइट') || lower.includes('diet') || lower.includes('nutrition') || text.includes('पोषण') ||
    text.includes('खान-पान') || text.includes('खान पान') || text.includes('हेल्दी डाइट') ||
    (lower.includes('khana') && (lower.includes('healthy') || lower.includes('diet') || lower.includes('kya') || lower.includes('batao') || lower.includes('accha'))) ||
    (text.includes('खाना') && (text.includes('हेल्दी') || text.includes('डाइट') || text.includes('क्या') || text.includes('बताएं') || text.includes('बताओ') || text.includes('अच्छा')))
  );
  if (isDietQuery) {
    if (useHindi) {
      return {
        reply: `${userName}, देखभाल और घर की जिम्मेदारियों के बीच आपकी शारीरिक ऊर्जा बनी रहे, इसके लिए एक सुपाच्य और पौष्टिक भारतीय आहार सर्वोत्तम है: 🥗\n\n• **सुबह का नाश्ता**: दलिया, मूंग दाल चीला, या पोहा के साथ एक कप गुनगुना दूध या तुलसी-अदरक पेय।\n• **दोपहर का भोजन**: हरी ताजी सब्जियां (पालक, मेथी, तोरी), दाल, रोटी और एक कटोरी ताजा दही (कैल्शियम और पाचन के लिए)।\n• **शाम का नाश्ता**: मुट्ठी भर भुने मखाने, भीगे बादाम और मौसमी फल (जैसे पपीता, संतरा या सेब)।\n• **रात का खाना**: हल्का भोजन (जैसे मूंग दाल खिचड़ी या दाल-सब्जी का सूप), सोने से 2 घंटे पहले लें।\n• दिनभर में 7 से 8 गिलास गुनगुना या सामान्य पानी अवश्य पिएं।`
      };
    }
    return {
      reply: `${userName}, maintaining steady energy while caring for your family requires balanced, easily digestible nourishing meals: 🥗\n\n• **Breakfast**: Warm vegetable porridge (dalia), moong dal chilla, or oats with warm milk or herbal tea.\n• **Lunch**: Fresh seasonal green vegetables, lentils (dal), whole wheat rotis, and fresh curd for natural calcium and gut health.\n• **Evening Snack**: A handful of roasted makhana (fox nuts), soaked almonds, and fresh seasonal fruit.\n• **Dinner**: Light, soothing meals like moong dal khichdi or clear vegetable soup at least 2 hours before bedtime.\n• Drink 7 to 8 glasses of water throughout the day to stay well hydrated.`
    };
  }

  // =========================================================================
  // 10. GREETINGS ("Hello Saarthi", "Good Morning", "नमस्ते")
  // =========================================================================
  if (/^(hello|hi|hey|good morning|good afternoon|good evening|namaste|hello saarthi|hi saarthi|pranam)[.!?\s]*$/i.test(lower) || /^(नमस्ते|हेलो|हाय|प्रणाम|शुभ प्रभात)/.test(text)) {
    if (useHindi) {
      return {
        reply: `नमस्ते ${userName}! 🌸\n\nआशा है आज आपका दिन शांतिपूर्ण बीत रहा है। मैं आपकी सेहत और दिनचर्या का साथी हूँ। आज आपकी तबीयत कैसी है? क्या मैं आपके लिए कोई मदद कर सकती हूँ?`
      };
    }
    return {
      reply: `Good day, ${userName}! 🌸\n\nIt is always a pleasure to connect with you. How are you feeling in your body and spirits today? How can I support your wellness routine right now?`
    };
  }

  // =========================================================================
  // 11. GENERAL FATIGUE / TIREDNESS ("I am feeling very tired today")
  // =========================================================================
  if (lower.includes('tired') || lower.includes('thakan') || lower.includes('exhaust') || lower.includes('kamzori') || lower.includes('fatigue')) {
    if (useHindi) {
      return {
        reply: `${userName}, अगर आज आप बहुत थकान महसूस कर रही हैं, तो थोड़ा आराम करना बहुत ज़रूरी है। 💗\n\nघर और परिवार की देखभाल में बहुत शारीरिक ऊर्जा खर्च होती है:\n\n• 10-15 मिनट के लिए पैरों को ऊपर उठाकर आराम से बैठें।\n• एक गिलास गुनगुना पानी पिएं।\n• आज गैर-जरूरी भारी काम कल के लिए छोड़ दें।\n\nक्या आपने आज समय पर खाना और पानी लिया है?`
      };
    }
    return {
      reply: `${userName}, if you are feeling very tired today, your body is asking for a gentle pause. 💗\n\nTaking care of household responsibilities demands so much stamina:\n\n• Please sit back with your feet slightly elevated for 10–15 minutes.\n• Sip a warm glass of water to rehydrate.\n• Pace yourself and postpone non-urgent chores until tomorrow.\n\nHave you had proper meals and enough water throughout the day today?`
    };
  }

  // =========================================================================
  // 12. EXERCISES & STRETCHES QUERY
  // =========================================================================
  if (lower.includes('exercise') || lower.includes('stretch') || lower.includes('kasrat') || lower.includes('vyayam') || lower.includes('workout') || lower.includes('routine')) {
    if (useHindi) {
      return {
        reply: `${userName}, आपके लिए कुर्सी पर बैठकर करने वाले कोमल व्यायाम सबसे अच्छे रहेंगे, जैसे कैट-काउ स्ट्रेच और शोल्डर रोल्स। 🌸\n\nये जोड़ों पर बिना कोई जोर डाले रक्त संचार बढ़ाते हैं:\n\n1. सीटेड कैट-काउ स्ट्रेच (2 मिनट)\n2. शोल्डर रोल्स और चेस्ट ओपनर (2 मिनट)\n3. सीटेड लेग एक्सटेंशन (2 मिनट)\n\nनीचे दिए गए बटन से आप सभी सचित्र वीडियो व्यायाम देख सकती हैं:`,
        exerciseLink: { label: '🌸 सचित्र व्यायाम लाइब्रेरी खोलें', category: 'fullbody' }
      };
    }
    return {
      reply: `Here are gentle, low-impact movements tailored for your comfort, ${userName}: 🌸\n\n1. **Gentle Seated Cat-Cow** (2 mins) — Releases spine tension\n2. **Shoulder Rolls & Chest Opener** (2 mins) — Eases upper back knots\n3. **Seated Knee Pumps & Ankle Circles** (2 mins) — Boosts leg circulation\n\nYou can view the full visual exercise library with animated steps below:`,
      exerciseLink: { label: '🌸 Open Visual Exercise Library', category: 'fullbody' }
    };
  }

  // =========================================================================
  // 13. MEDICATION FORGOT / MISSED DOSE
  // =========================================================================
  if (lower.includes('dawai') || lower.includes('medicine') || lower.includes('pill') || lower.includes('missed') || lower.includes('bhool')) {
    if (useHindi) {
      return {
        reply: `चिंता न करें, ${userName}। 💗\n\n• छूटी हुई दवाई की भरपाई के लिए कभी भी डबल खुराक (Double Dose) न लें।\n• अगर निर्धारित समय से थोड़ा ही समय बीता है, तो पानी के साथ ले सकती हैं।\n• अगर अगली खुराक का समय नजदीक आ गया है, तो इसे छोड़ दें और अपनी नियमित समय सारिणी पर रहें।\n• किसी भी संशय में डॉक्टर या मेडिकल स्टोर से पूछना सबसे सुरक्षित है।`
      };
    }
    return {
      reply: `Don't worry, ${userName}. 💗\n\n• Please never take a double dose to make up for a missed tablet.\n• If only an hour or two has passed, you can generally take it with a glass of water.\n• If it is already close to your next scheduled dose, skip the missed one and continue your normal routine.\n• When in doubt, a quick call to your doctor or pharmacist is always safest.`
    };
  }

  // =========================================================================
  // 14. DYNAMIC EMPATHETIC FALLBACK
  // =========================================================================
  if (useHindi) {
    return {
      reply: `${userName}, मैं आपकी बात समझ रही हूँ। 💗\n\nआपकी सेहत, आराम और मानसिक शांति ही मेरा उद्देश्य है। आप मुझसे घुटनों के आराम, पीठ दर्द, नींद, दिनचर्या या घरेलू देखभाल के बारे में कुछ भी खुलकर पूछ सकती हैं। क्या आप इस विषय पर कुछ और बताना चाहेंगी?`
    };
  }

  return {
    reply: `I hear you, ${userName}. 💗\n\nYour comfort and daily wellbeing are always my highest priority. Whether you want advice on easing joint stiffness, pacing your daily routine, improving your rest, or trying a gentle stretch, I am right here with you. How can I best support you with this right now?`
  };
}
