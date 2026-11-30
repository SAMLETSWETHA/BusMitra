import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import mockData from '../data/mock-data.json';
import { TRANSLATIONS } from '../translations/translations';
import {
  speakPrompt,
  stopSpeaking,
  createSpeechRecognition,
  stopListening as stopStt,
  parseVoiceInput,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported
} from '../services/speechService';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const kioskConfig = mockData.kioskConfig;
  const stops = mockData.stops;
  const routes = mockData.routes;

  // Journey Steps:
  // 'LANG_SELECT' -> 'DESTINATION_SELECT' -> 'DESTINATION_CONFIRM' -> 'ROUTE_SELECT' -> 'TICKET_QUANTITY' -> 'PAYMENT' -> 'TICKET_SUCCESS'
  const [lang, setLang] = useState('en'); // 'en' | 'te' | 'hi'
  const [step, setStep] = useState('LANG_SELECT');
  const [pendingDestination, setPendingDestination] = useState(null);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [ticketCount, setTicketCount] = useState(2); // Default 2 as in prompt example
  const [paymentMethod, setPaymentMethod] = useState(null); // 'CASH' | 'UPI'
  const [paymentStatus, setPaymentStatus] = useState('IDLE'); // 'IDLE' | 'PROCESSING' | 'SUCCESS' | 'FAILED'
  const [cashInserted, setCashInserted] = useState(0);
  const [activeTicket, setActiveTicket] = useState(null);

  // Simulation flags for test scenarios
  const [isNetworkOffline, setIsNetworkOffline] = useState(false);
  const [paymentErrorNotice, setPaymentErrorNotice] = useState(null);

  // Kiosk Accessibility & UI Controls
  const [fontSize, setFontSize] = useState('normal');
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(false);

  // Speech State
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [lastPromptText, setLastPromptText] = useState('');
  const [voiceFeedback, setVoiceFeedback] = useState(null);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [speechError, setSpeechError] = useState(null);

  const recognitionRef = useRef(null);
  const feedbackTimeoutRef = useRef(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  useEffect(() => {
    const sttOk = isSpeechRecognitionSupported();
    if (!sttOk) {
      setSpeechSupported(false);
      setSpeechError(t.speechNotSupported);
    }
  }, [t]);

  const triggerVoiceFeedback = useCallback((msg, type = 'info') => {
    if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current);
    setVoiceFeedback({ message: msg, type });
    feedbackTimeoutRef.current = setTimeout(() => {
      setVoiceFeedback(null);
    }, 4500);
  }, []);

  // Assistant Voice Announcement
  const speak = useCallback((text) => {
    if (isAudioMuted) return;
    setLastPromptText(text);
    setIsSpeaking(true);
    speakPrompt(text, lang, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false)
    });
  }, [lang, isAudioMuted]);

  // Repeat last announced phrase
  const handleRepeatVoice = useCallback(() => {
    if (lastPromptText) {
      triggerVoiceFeedback(`Repeating: "${lastPromptText.slice(0, 40)}..."`, 'info');
      speak(lastPromptText);
    } else {
      triggerVoiceFeedback(t.controls.repeatVoice, 'info');
    }
  }, [lastPromptText, speak, triggerVoiceFeedback, t]);

  // Reset entire journey to start
  const handleResetJourney = useCallback(() => {
    stopSpeaking();
    stopStt();
    setIsListening(false);
    setPendingDestination(null);
    setSelectedDestination(null);
    setSelectedRoute(null);
    setTicketCount(2);
    setPaymentMethod(null);
    setPaymentStatus('IDLE');
    setPaymentErrorNotice(null);
    setCashInserted(0);
    setActiveTicket(null);
    setLiveTranscript('');
    setStep('LANG_SELECT');
    triggerVoiceFeedback(lang === 'te' ? 'కొత్త ప్రయాణం ప్రారంభమైంది' : lang === 'hi' ? 'नई यात्रा शुरू हुई' : 'Journey restarted', 'success');
  }, [lang, triggerVoiceFeedback]);

  // Go back one step
  const handleGoBack = useCallback(() => {
    stopSpeaking();
    if (step === 'DESTINATION_SELECT') {
      setStep('LANG_SELECT');
    } else if (step === 'DESTINATION_CONFIRM') {
      setPendingDestination(null);
      setStep('DESTINATION_SELECT');
    } else if (step === 'ROUTE_SELECT') {
      setStep('DESTINATION_SELECT');
    } else if (step === 'TICKET_QUANTITY') {
      setStep('ROUTE_SELECT');
    } else if (step === 'PAYMENT') {
      setPaymentMethod(null);
      setPaymentStatus('IDLE');
      setPaymentErrorNotice(null);
      setCashInserted(0);
      setStep('TICKET_QUANTITY');
    } else if (step === 'TICKET_SUCCESS') {
      handleResetJourney();
    }
  }, [step, handleResetJourney]);

  // Select language and confirm
  const handleSelectLanguage = useCallback((selectedLang) => {
    setLang(selectedLang);
    setStep('DESTINATION_SELECT');
    const confirmMsg = selectedLang === 'te' 
      ? TRANSLATIONS.te.prompts.langConfirmed 
      : selectedLang === 'hi' 
      ? TRANSLATIONS.hi.prompts.langConfirmed 
      : TRANSLATIONS.en.prompts.langConfirmed;
    triggerVoiceFeedback(selectedLang === 'te' ? 'తెలుగు ఎంచుకున్నారు' : selectedLang === 'hi' ? 'हिन्दी चुनी गई' : 'English selected', 'success');
    speak(confirmMsg);
  }, [speak, triggerVoiceFeedback]);

  // Destination confirmation handler
  const handleConfirmDestination = useCallback((isConfirmed) => {
    if (isConfirmed && pendingDestination) {
      setSelectedDestination(pendingDestination);
      setPendingDestination(null);
      setStep('ROUTE_SELECT');
      triggerVoiceFeedback(`✓ Destination confirmed: ${pendingDestination.name[lang] || pendingDestination.name.en}`, 'success');
    } else {
      setPendingDestination(null);
      setStep('DESTINATION_SELECT');
      const retryMsg = lang === 'te'
        ? "సరే, దయచేసి మీ గమ్యస్థానాన్ని మళ్లీ చెప్పండి."
        : lang === 'hi'
        ? "ठीक है, कृपया अपनी मंज़िल का नाम दोबारा बोलें।"
        : "Okay, please speak your destination again.";
      speak(retryMsg);
      triggerVoiceFeedback(retryMsg, 'info');
    }
  }, [pendingDestination, lang, speak, triggerVoiceFeedback]);

  // Voice Input Router
  const handleVoiceInputParsed = useCallback((parsed) => {
    if (!parsed) return;

    // Global navigation commands
    if (parsed.type === 'COMMAND') {
      if (parsed.action === 'REPEAT') {
        handleRepeatVoice();
        return;
      }
      if (parsed.action === 'BACK') {
        handleGoBack();
        return;
      }
      if (parsed.action === 'CANCEL') {
        handleResetJourney();
        return;
      }
      if (parsed.action === 'HELP') {
        setIsHelpOpen(true);
        return;
      }
    }

    // Step 1: Language Selection by voice
    if (step === 'LANG_SELECT') {
      if (parsed.type === 'SELECT_LANGUAGE') {
        handleSelectLanguage(parsed.language);
        return;
      }
    }

    // Step 2: Destination Query & Confirmation
    if (step === 'DESTINATION_SELECT') {
      if (parsed.type === 'DESTINATION_MATCH') {
        setPendingDestination(parsed.stop);
        setStep('DESTINATION_CONFIRM');
        return;
      } else {
        const unclearMsg = t.prompts.unclearSpeech;
        speak(unclearMsg);
        triggerVoiceFeedback(unclearMsg, 'warning');
      }
    } else if (step === 'DESTINATION_CONFIRM') {
      if (parsed.type === 'CONFIRMATION') {
        handleConfirmDestination(parsed.value);
        return;
      } else if (parsed.type === 'DESTINATION_MATCH') {
        // Passenger spoke corrected destination directly!
        setPendingDestination(parsed.stop);
        return;
      }
    } else if (step === 'ROUTE_SELECT') {
      if (parsed.type === 'ROUTE_MATCH') {
        setSelectedRoute(parsed.route);
        setStep('TICKET_QUANTITY');
        return;
      } else if (parsed.type === 'CONFIRMATION' && parsed.value) {
        // If passenger says "Yes" to "purchase a ticket?"
        const bestRoute = routes.find(r => r.destinationStopId === selectedDestination?.id) || routes[0];
        setSelectedRoute(bestRoute);
        setStep('TICKET_QUANTITY');
        return;
      }
    } else if (step === 'TICKET_QUANTITY') {
      if (parsed.type === 'TICKET_QUANTITY') {
        setTicketCount(parsed.quantity);
        triggerVoiceFeedback(`✓ ${parsed.quantity} Ticket(s)`, 'success');
      }
    } else if (step === 'PAYMENT') {
      if (parsed.type === 'PAYMENT_METHOD') {
        setPaymentMethod(parsed.method);
        triggerVoiceFeedback(`✓ ${parsed.method} Payment Selected`, 'info');
      }
    }
  }, [step, lang, routes, selectedDestination, handleRepeatVoice, handleGoBack, handleResetJourney, handleSelectLanguage, handleConfirmDestination, speak, triggerVoiceFeedback, t]);

  // Toggle voice recognition
  const toggleListening = useCallback(() => {
    if (isListening) {
      stopStt();
      setIsListening(false);
      return;
    }

    if (!isSpeechRecognitionSupported()) {
      triggerVoiceFeedback(t.speechNotSupported, 'warning');
      return;
    }

    stopSpeaking();
    setIsListening(true);
    setLiveTranscript('');
    setSpeechError(null);

    const recognition = createSpeechRecognition({
      lang,
      continuous: false,
      interimResults: true,
      onStart: () => setIsListening(true),
      onResult: ({ finalTranscript, interimTranscript }) => {
        const text = finalTranscript || interimTranscript;
        setLiveTranscript(text);

        if (finalTranscript) {
          const parsed = parseVoiceInput(finalTranscript, stops, routes);
          handleVoiceInputParsed(parsed);
          setIsListening(false);
        }
      },
      onError: (err) => {
        setIsListening(false);
        if (err.error === 'not-allowed') {
          setSpeechError(t.micPermissionDenied);
          triggerVoiceFeedback(t.micPermissionDenied, 'warning');
        } else if (err.error === 'no-speech') {
          triggerVoiceFeedback(lang === 'te' ? 'ఏమీ వినిపించలేదు. దయచేసి మళ్లీ మాట్లాడండి.' : lang === 'hi' ? 'कुछ सुनाई नहीं दिया। कृपया पुनः बोलें।' : 'No speech heard. Please try speaking again.', 'info');
        }
      },
      onEnd: () => setIsListening(false)
    });

    recognitionRef.current = recognition;
    if (recognition) {
      try {
        recognition.start();
      } catch (e) {
        setIsListening(false);
      }
    }
  }, [isListening, lang, stops, routes, handleVoiceInputParsed, triggerVoiceFeedback, t]);

  // Conversational Announcements for Step Transitions
  useEffect(() => {
    if (step === 'LANG_SELECT') {
      speak(t.prompts.langSelect);
    } else if (step === 'DESTINATION_SELECT') {
      speak(t.prompts.pickupLocation);
    } else if (step === 'DESTINATION_CONFIRM' && pendingDestination) {
      const destName = pendingDestination.name[lang] || pendingDestination.name.en;
      const prompt = t.prompts.confirmDestination.replace('{dest}', destName);
      speak(prompt);
    } else if (step === 'ROUTE_SELECT' && selectedDestination) {
      if (isNetworkOffline) {
        speak(t.prompts.networkErrorNotice);
      } else {
        const destName = selectedDestination.name[lang] || selectedDestination.name.en;
        const matching = routes.filter(r => r.destinationStopId === selectedDestination.id);
        const count = matching.length || 3;
        const nextRoute = matching[0] || routes[0];
        const prompt = t.prompts.busDiscovery
          .replace('{count}', count)
          .replace('{dest}', destName)
          .replace('{route}', nextRoute.routeNumber)
          .replace('{mins}', nextRoute.simulatedMinutes);
        speak(prompt);
      }
    } else if (step === 'TICKET_QUANTITY' && selectedRoute) {
      const destName = selectedDestination?.name[lang] || selectedDestination?.name.en;
      const totalFare = selectedRoute.baseFare * ticketCount;
      const prompt = `${t.prompts.askTickets} ${t.prompts.confirmFare.replace('{count}', ticketCount).replace('{dest}', destName).replace('{amount}', totalFare)}`;
      speak(prompt);
    } else if (step === 'PAYMENT' && selectedRoute) {
      // Payment instruction announced
      if (paymentMethod === 'CASH') {
        speak(t.prompts.cashInsert);
      } else {
        speak(t.prompts.upiScan);
      }
    } else if (step === 'TICKET_SUCCESS' && activeTicket) {
      const prompt = t.prompts.ticketReady.replace('{mins}', activeTicket.simulatedMinutes || '4');
      speak(prompt);
    }
  }, [step, pendingDestination, selectedDestination, selectedRoute, ticketCount, paymentMethod, isNetworkOffline, lang]);

  // Complete Payment and Issue Ticket
  const completePaymentAndIssueTicket = useCallback((method) => {
    if (!selectedRoute || !selectedDestination) return;

    setPaymentStatus('PROCESSING');
    setPaymentErrorNotice(null);
    stopSpeaking();

    setTimeout(() => {
      const ticketId = 'TGSRTC-' + Math.floor(100000 + Math.random() * 900000);
      const totalAmount = selectedRoute.baseFare * ticketCount;
      const now = new Date();

      const ticket = {
        ticketId,
        issuedAt: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        issuedDate: now.toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' }),
        pickupStop: kioskConfig.name[lang] || kioskConfig.name.en,
        destinationStop: selectedDestination.name[lang] || selectedDestination.name.en,
        routeNumber: selectedRoute.routeNumber,
        busType: selectedRoute.busType,
        platform: selectedRoute.platform,
        ticketCount,
        baseFare: selectedRoute.baseFare,
        totalAmount,
        paymentMethod: method,
        simulatedGps: selectedRoute.simulatedGps,
        simulatedMinutes: selectedRoute.simulatedMinutes
      };

      setActiveTicket(ticket);
      setPaymentStatus('SUCCESS');
      setStep('TICKET_SUCCESS');
      triggerVoiceFeedback(lang === 'te' ? 'టికెట్ సిద్ధమైంది! క్రింద సేకరించండి' : lang === 'hi' ? 'टिकट तैयार है! नीचे से प्राप्त करें' : 'Ticket issued! Please collect from slot.', 'success');
    }, 1500);
  }, [selectedRoute, selectedDestination, ticketCount, kioskConfig, lang, triggerVoiceFeedback]);

  // Simulate Payment Failure (Requirement: "Do not generate a valid ticket. Offer the passenger another payment attempt.")
  const simulatePaymentFailure = useCallback(() => {
    setPaymentStatus('FAILED');
    setPaymentErrorNotice(t.prompts.paymentFailed);
    speak(t.prompts.paymentFailed);
    triggerVoiceFeedback('Payment failed. Please retry or choose Cash.', 'warning');
  }, [t, speak, triggerVoiceFeedback]);

  return (
    <AppContext.Provider
      value={{
        kioskConfig,
        stops,
        routes,
        lang,
        setLang,
        step,
        setStep,
        pendingDestination,
        setPendingDestination,
        selectedDestination,
        setSelectedDestination,
        selectedRoute,
        setSelectedRoute,
        ticketCount,
        setTicketCount,
        paymentMethod,
        setPaymentMethod,
        paymentStatus,
        setPaymentStatus,
        paymentErrorNotice,
        setPaymentErrorNotice,
        cashInserted,
        setCashInserted,
        activeTicket,
        isNetworkOffline,
        setIsNetworkOffline,
        fontSize,
        setFontSize,
        isHelpOpen,
        setIsHelpOpen,
        isAudioMuted,
        setIsAudioMuted,
        isListening,
        isSpeaking,
        liveTranscript,
        voiceFeedback,
        speechSupported,
        speechError,
        t,
        speak,
        toggleListening,
        handleRepeatVoice,
        handleGoBack,
        handleResetJourney,
        handleSelectLanguage,
        handleConfirmDestination,
        completePaymentAndIssueTicket,
        simulatePaymentFailure
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
