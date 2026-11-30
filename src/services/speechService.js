// Web Speech API Service for BusMitra (Voice-First Kiosk for All Passengers)

export const isSpeechRecognitionSupported = () => {
  return typeof window !== 'undefined' && 
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
};

export const isSpeechSynthesisSupported = () => {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
};

// Map internal language codes to BCP 47 language tags
export const getLangLocale = (lang) => {
  switch (lang) {
    case 'te':
      return 'te-IN';
    case 'hi':
      return 'hi-IN';
    case 'en':
    default:
      return 'en-IN';
  }
};

let currentRecognition = null;
let currentUtterance = null;

/**
 * Text to Speech (TTS)
 * Tuned with friendly, patient, slightly slower pace (0.88x) for elderly passengers
 */
export const speakPrompt = (text, lang = 'en', { onStart, onEnd, onError } = {}) => {
  if (!isSpeechSynthesisSupported()) {
    console.warn('[BusMitra TTS] SpeechSynthesis not supported');
    onError?.('Speech synthesis not supported');
    return;
  }

  try {
    window.speechSynthesis.cancel(); // Stop ongoing speech

    const locale = getLangLocale(lang);
    const utterance = new SpeechSynthesisUtterance(text);
    currentUtterance = utterance;

    utterance.lang = locale;
    utterance.rate = 0.88; // Patient, warm, slow speed ideal for transit kiosk
    utterance.pitch = 1.05; // Friendly and clear

    // Pick best available voice
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length > 0) {
      const matchingVoice = voices.find(v => v.lang.toLowerCase() === locale.toLowerCase()) ||
                            voices.find(v => v.lang.toLowerCase().startsWith(lang)) ||
                            voices.find(v => v.lang.includes('IN')) ||
                            voices[0];
      if (matchingVoice) {
        utterance.voice = matchingVoice;
      }
    }

    utterance.onstart = () => {
      onStart?.();
    };

    utterance.onend = () => {
      currentUtterance = null;
      onEnd?.();
    };

    utterance.onerror = (e) => {
      console.warn('[BusMitra TTS] Utterance error:', e);
      currentUtterance = null;
      onError?.(e);
    };

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.error('[BusMitra TTS] Error speaking:', err);
    onError?.(err);
  }
};

export const stopSpeaking = () => {
  if (isSpeechSynthesisSupported()) {
    try {
      window.speechSynthesis.cancel();
      currentUtterance = null;
    } catch (e) {
      console.warn('[BusMitra TTS] cancel error', e);
    }
  }
};

/**
 * Speech to Text (STT)
 */
export const createSpeechRecognition = ({
  lang = 'en',
  continuous = false,
  interimResults = true,
  onResult,
  onError,
  onStart,
  onEnd
}) => {
  if (!isSpeechRecognitionSupported()) {
    onError?.({ error: 'not-supported', message: 'Speech Recognition is not supported by your browser.' });
    return null;
  }

  try {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = getLangLocale(lang);
    recognition.continuous = continuous;
    recognition.interimResults = interimResults;
    recognition.maxAlternatives = 3;

    recognition.onstart = () => {
      onStart?.();
    };

    recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const item = event.results[i];
        const transcriptPart = item[0].transcript;
        if (item.isFinal) {
          finalTranscript += transcriptPart;
        } else {
          interimTranscript += transcriptPart;
        }
      }

      onResult?.({
        finalTranscript: finalTranscript.trim(),
        interimTranscript: interimTranscript.trim(),
        isFinal: Boolean(finalTranscript)
      });
    };

    recognition.onerror = (event) => {
      console.warn('[BusMitra STT] Recognition error:', event.error);
      onError?.(event);
    };

    recognition.onend = () => {
      currentRecognition = null;
      onEnd?.();
    };

    currentRecognition = recognition;
    return recognition;
  } catch (err) {
    console.error('[BusMitra STT] Init error:', err);
    onError?.({ error: 'init-failed', message: err.message });
    return null;
  }
};

export const stopListening = () => {
  if (currentRecognition) {
    try {
      currentRecognition.stop();
    } catch (e) {
      console.warn('[BusMitra STT] Stop error:', e);
    }
    currentRecognition = null;
  }
};

/**
 * Universal Multi-language and Code-Mixed Voice Command Parser
 * Recognizes Telugu, Hindi, Indian English, and Code-Mixed phrases:
 * e.g. "Secunderabad vellali", "2 tickets kavali", "cash lo istha", "Secunderabad jaana hai"
 */
export const parseVoiceInput = (rawTranscript, stops = [], routes = []) => {
  if (!rawTranscript) return null;

  const text = rawTranscript.trim().toLowerCase();

  // 1. Language Selection Intent (for Step 1)
  const teluguLangKeywords = ['telugu', 'తెలుగు', 'telgu', 'telugulo', 'telugu lo'];
  if (teluguLangKeywords.some(kw => text.includes(kw))) {
    return { type: 'SELECT_LANGUAGE', language: 'te', raw: text };
  }

  const hindiLangKeywords = ['hindi', 'हिन्दी', 'हिंदी', 'hindime', 'hindi me'];
  if (hindiLangKeywords.some(kw => text.includes(kw))) {
    return { type: 'SELECT_LANGUAGE', language: 'hi', raw: text };
  }

  const englishLangKeywords = ['english', 'ఇంగ్లీష్', 'अंग्रेजी', 'angreji'];
  if (englishLangKeywords.some(kw => text.includes(kw))) {
    return { type: 'SELECT_LANGUAGE', language: 'en', raw: text };
  }

  // 2. Affirmation / Confirmation (Yes vs No)
  const yesKeywords = [
    'yes', 'correct', 'right', 'ha', 'haan', 'haanji', 'sahi', 'sahi hai', 'thik hai',
    'avunu', 'avunandi', 'sare', 'sarigga', 'sariggane', 'okati',
    'అవును', 'ఔను', 'అవునండి', 'సరే', 'సరిగ్గా', 'సరిగ్గానే ఉంది', 'హా',
    'हाँ', 'सही है', 'हाँजी', 'ठीक है', 'सही'
  ];
  if (yesKeywords.some(kw => text === kw || text.startsWith(kw + ' ') || text.endsWith(' ' + kw))) {
    return { type: 'CONFIRMATION', value: true, raw: text };
  }

  const noKeywords = [
    'no', 'wrong', 'not correct', 'change', 'nahi', 'nahin', 'galat', 'badlo',
    'kadu', 'kadandi', 'ledu', 'vaddu', 'tappu',
    'కాదు', 'కాదండి', 'లేదు', 'వద్దు', 'తప్పు', 'మార్చండి',
    'नहीं', 'गलत', 'नहीं है', 'बदलो'
  ];
  if (noKeywords.some(kw => text === kw || text.startsWith(kw + ' ') || text.endsWith(' ' + kw))) {
    return { type: 'CONFIRMATION', value: false, raw: text };
  }

  // 3. Universal Navigation Commands across English, Telugu & Hindi
  const repeatKeywords = [
    'repeat', 'malli', 'malli cheppu', 'cheppu', 'phir se', 'fir se', 'dohraen', 'doobara', 'once more',
    'మళ్లీ', 'మళ్ళీ', 'మళ్ళీ చెప్పు', 'మరోసారి', 'दोहराएं', 'फिर से', 'दोबारा', 'एक बार और'
  ];
  if (repeatKeywords.some(kw => text.includes(kw))) {
    return { type: 'COMMAND', action: 'REPEAT', raw: text };
  }

  const backKeywords = [
    'back', 'previous', 'go back', 'venakki', 'venuka', 'peeche', 'piche', 'vapas',
    'వెనక్కి', 'వెనుకకు', 'పీఛే', 'వాపస్', 'वापस', 'पीछे', 'पीछे जाओ'
  ];
  if (backKeywords.some(kw => text.includes(kw))) {
    return { type: 'COMMAND', action: 'BACK', raw: text };
  }

  const cancelKeywords = [
    'cancel', 'stop', 'home', 'reset', 'exit', 'vaddu', 'raddu', 'raddhu', 'radd',
    'వద్దు', 'రద్దు', 'రద్దు చేయి', 'రద్దుచేయి', 'ఆపు',
    'रद्द', 'रद्द करें', 'कैंसिल', 'कैंसल', 'रोको'
  ];
  if (cancelKeywords.some(kw => text.includes(kw))) {
    return { type: 'COMMAND', action: 'CANCEL', raw: text };
  }

  const helpKeywords = [
    'help', 'sahayam', 'madad', 'sahayata', 'guide', 'ela vadali',
    'సహాయం', 'హెల్ప్', 'ఎలా వాడాలి', 'మదద్', 'मदद', 'सहायता', 'हेल्प'
  ];
  if (helpKeywords.some(kw => text.includes(kw))) {
    return { type: 'COMMAND', action: 'HELP', raw: text };
  }

  // 4. Payment Methods (including code-mixed phrases)
  const cashKeywords = [
    'cash', 'cash payment', 'notes', 'currency', 'డబ్బులు', 'నగదు', 'క్యాష్', 'కరెన్సీ',
    'cash istha', 'cash lo pay chestha', 'कैश', 'नकद', 'रुपये', 'कैश दूंगा'
  ];
  if (cashKeywords.some(kw => text.includes(kw))) {
    return { type: 'PAYMENT_METHOD', method: 'CASH', raw: text };
  }

  const upiKeywords = [
    'upi', 'qr', 'scan', 'phonepe', 'gpay', 'paytm', 'bhim', 'యూపీఐ', 'క్యూఆర్',
    'upi chestha', 'यूपीआई', 'क्यूआर', 'स्कैन', 'गूगल पे', 'फोन पे'
  ];
  if (upiKeywords.some(kw => text.includes(kw))) {
    return { type: 'PAYMENT_METHOD', method: 'UPI', raw: text };
  }

  // 5. Ticket Quantities (Numbers 1 through 6, and code-mixed "2 tickets", "rendu kavali")
  const numberMap = [
    { num: 1, words: ['1', 'one', 'single', 'first', 'ఒకటి', 'ఒక', 'okati', 'ek', 'एक', 'पहला'] },
    { num: 2, words: ['2', 'two', 'pair', 'double', 'రెండు', 'rendu', 'do', 'दो', 'दोहरा'] },
    { num: 3, words: ['3', 'three', 'triple', 'మూడు', 'moodu', 'teen', 'तीन'] },
    { num: 4, words: ['4', 'four', 'నాలుగు', 'naalugu', 'char', 'चार'] },
    { num: 5, words: ['5', 'five', 'ఐదు', 'aidu', 'paanch', 'पांच'] },
    { num: 6, words: ['6', 'six', 'ఆరు', 'aaru', 'chhah', 'छह'] }
  ];

  for (const item of numberMap) {
    if (item.words.some(word => 
      text === word || 
      text.includes(word + ' ticket') || 
      text.includes(word + ' tickets') || 
      text.includes(word + ' కావాలి') || 
      text.includes(word + ' kavali') || 
      text.includes(word + ' ఇవ్వు') || 
      text.includes(word + ' chahiye') || 
      text.includes(word + ' टिकट')
    )) {
      return { type: 'TICKET_QUANTITY', quantity: item.num, raw: text };
    }
  }

  // 6. Check Specific Bus Route Number Match (e.g. 10H, 49M, 10K, 222, 127H, Pushpak)
  for (const route of routes) {
    const routeNumClean = route.routeNumber.toLowerCase().replace(/[^a-z0-9]/g, '');
    const cleanText = text.replace(/[^a-z0-9]/g, '');
    if (cleanText.includes(routeNumClean) || text.includes(route.routeNumber.toLowerCase())) {
      return { type: 'ROUTE_MATCH', route, raw: text };
    }
  }

  // 7. Match Destination Stop (Supports regional phrases like "Secunderabad vellali", "povale", "jaana hai")
  for (const stop of stops) {
    if (stop.voiceKeywords) {
      for (const kw of stop.voiceKeywords) {
        if (text.includes(kw.toLowerCase())) {
          return { type: 'DESTINATION_MATCH', stop, matchedKeyword: kw, raw: text };
        }
      }
    }

    const enName = (stop.name.en || '').toLowerCase();
    const teName = (stop.name.te || '').toLowerCase();
    const hiName = (stop.name.hi || '').toLowerCase();

    if (text.includes(enName) || text.includes(teName) || text.includes(hiName)) {
      return { type: 'DESTINATION_MATCH', stop, matchedKeyword: enName, raw: text };
    }
  }

  return { type: 'UNRECOGNIZED', raw: text };
};
