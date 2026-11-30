export const TRANSLATIONS = {
  en: {
    appTitle: "BusMitra",
    appSubtitle: "Voice-First Smart Bus Stop Assistant",
    tagline: "Just Speak. Find Your Bus. Get Your Ticket. Travel Easily.",
    currentStopPrefix: "Current Bus Stop",
    kioskIdPrefix: "Kiosk ID",
    listening: "Listening... Please speak",
    speaking: "Speaking...",
    readyToListen: "Tap mic or speak",
    micPermissionDenied: "Microphone permission is blocked. Please enable it in browser settings or use the large touch buttons.",
    speechNotSupported: "Speech Recognition is not supported by your browser. Large touch buttons are fully active!",
    voiceCommandsTip: "Say: 'Repeat', 'Back', 'Cancel', 'Help' anytime",

    // Conversational Prompts for Text-to-Speech
    prompts: {
      // Step 1: Language selection prompt
      langSelect: "Welcome to BusMitra! Which language would you like to speak? Telugu, Hindi or English?",
      langConfirmed: "You have selected English. Welcome to BusMitra!",

      // Step 2: Pickup announcement and destination query
      pickupLocation: "You are at Ameerpet Bus Stop. Where would you like to go?",
      confirmDestination: "Your destination is {dest}. Is that correct? Please say Yes to confirm, or No to change.",

      // Step 3: Bus discovery & live tracking conversational summary
      busDiscovery: "There are {count} buses going towards {dest}. The next bus, number {route}, will arrive in approximately {mins} minutes. Would you like to know the other bus timings, or purchase a ticket?",
      otherBuses: "Other buses towards {dest} are: {list}. Would you like to select one of these routes?",
      networkErrorNotice: "Notice: Live tracking is temporarily unavailable due to a network communication issue. Showing scheduled timetable instead.",

      // Step 4: Ticket booking
      askTickets: "Would you like to purchase a ticket? How many tickets do you need? You can say 'two tickets' or choose on screen.",
      confirmFare: "{count} tickets to {dest}. The total fare is ₹{amount}. Would you like to pay by cash or UPI?",

      // Step 5: Payment instructions & failure
      cashInsert: "Please insert cash notes into the slot below. The machine accepts ₹10, ₹20, ₹50, ₹100, ₹200, and ₹500 notes.",
      upiScan: "Please scan the QR code with any UPI app like Google Pay, PhonePe, or Paytm on your phone.",
      paymentFailed: "Payment was not successful. A ticket has not been issued. Would you like to try again or switch to cash?",

      // Step 6: Dispensing tickets
      ticketReady: "Your tickets are ready. Please collect them from the slot. Your bus is expected in {mins} minutes. Have a safe journey!",

      // Error and assistance prompts
      unclearSpeech: "Sorry, I couldn't understand. Please speak slowly or try again.",
      noisyEnvironment: "Sorry, there is background noise. Could you please speak a little louder and clearer?",
      helpInfo: "BusMitra is easy to use. Just speak naturally. You can say your destination, number of tickets, and 'Repeat', 'Back', or 'Cancel' at any time."
    },

    // Navigation and Voice Controls
    controls: {
      repeat: "Repeat",
      repeatVoice: "Say 'Repeat'",
      back: "Back",
      backVoice: "Say 'Back'",
      cancel: "Cancel",
      cancelVoice: "Say 'Cancel'",
      help: "Voice Help",
      helpVoice: "Say 'Help'",
      reset: "New Journey",
      startVoice: "Tap to Speak",
      stopVoice: "Stop Listening",
      yes: "Yes, Correct",
      no: "No, Change"
    },

    // Step 1: Language Selection UI
    langStep: {
      heading: "Welcome to BusMitra! • బస్ మిత్రకు స్వాగతం!",
      subheading: "Which language would you like to speak? Select or speak your language:",
      teName: "తెలుగు",
      teSub: "Telugu (తెలంగాణ ప్రాంతీయ భాష)",
      hiName: "हिन्दी",
      hiSub: "Hindi (हिंदी बोलचाल)",
      enName: "English",
      enSub: "Indian English (Simple English)"
    },

    // Step 2: Destination & Confirmation UI
    destinationStep: {
      heading: "Where would you like to go?",
      subheading: "Speak your destination landmark or tap a popular stop below:",
      confirmHeading: "Is this your destination?",
      confirmQuestion: "Did you say",
      yesBtn: "Yes, Correct (Proceed)",
      noBtn: "No, Change Destination",
      popularStops: "Popular Destinations from Ameerpet",
      searchPlaceholder: "Or type destination (e.g. Secunderabad)..."
    },

    // Step 3: Bus Discovery UI
    routes: {
      heading: "Buses to",
      subheading: "Displaying available buses from Ameerpet Bus Stop:",
      simulatedNotice: "Simulated Live Tracking",
      networkErrorBadge: "Live Tracking Offline (Showing Timetable)",
      arrivingIn: "Arriving in",
      minutes: "mins",
      platform: "Platform",
      farePerTicket: "Fare per ticket",
      crowd: "Crowd",
      via: "Via",
      selectBus: "Book Tickets for This Bus",
      readOtherBuses: "Hear Other Bus Timings",
      noBuses: "No active buses found for this destination at the moment.",
      networkToggleOn: "Network Offline Mode (Test Fallback)",
      networkToggleOff: "Simulated Live GPS Mode"
    },

    // Step 4: Ticket Booking UI
    tickets: {
      heading: "How Many Tickets Do You Need?",
      subheading: "Journey to",
      route: "Bus Route",
      singleFare: "Fare per ticket",
      totalFare: "Total Amount to Pay",
      ticketCount: "Number of Passengers",
      proceedToPayment: "Choose Payment Method (₹{amount})"
    },

    // Step 5: Payment UI
    payment: {
      heading: "Select Payment Option",
      subheading: "Simple, contact-free kiosk payment simulator",
      totalDue: "Total Payable Amount",
      upiTitle: "Scan & Pay with UPI",
      upiDesc: "Google Pay, PhonePe, Paytm, BHIM",
      upiScanText: "Scan this QR code using your smartphone's camera or UPI app:",
      cashTitle: "Cash Deposit Slot",
      cashDesc: "Insert ₹10, ₹20, ₹50, ₹100, ₹200, ₹500 notes",
      cashInserted: "Amount Inserted",
      cashRemaining: "Amount Still Needed",
      cashChange: "Change to Return",
      insertNote: "Tap banknote to insert into validator:",
      simulateUpiSuccess: "Simulate Successful UPI Payment",
      simulatePaymentFail: "Simulate Payment Failure / Timeout",
      processingPayment: "Verifying payment...",
      cashInstructions: "Insert exact or higher amount. Any change will be dispensed below."
    },

    // Step 6: Ticket Dispensing UI
    ticket: {
      heading: "Tickets Ready! Collect Below ⬇",
      subheading: "Your bus is approaching Ameerpet Bus Stop. Have a pleasant journey!",
      authority: "TELANGANA STATE ROAD TRANSPORT CORPORATION (TGSRTC)",
      service: "BUSMITRA SMART PASSENGER KIOSK",
      ticketId: "Ticket ID / PNR",
      issueTime: "Issued At",
      origin: "Pickup Stop",
      destination: "Destination",
      routeNo: "Bus Number",
      busType: "Bus Type",
      passengers: "Passengers",
      amountPaid: "Total Paid",
      paymentMode: "Payment Method",
      status: "VALID & CONFIRMED",
      simulatedGpsStatus: "Simulated Bus Tracking",
      busStatusText: "Bus {bus} is {km} km away, currently near {landmark}",
      printTicket: "Print Physical Ticket",
      audioTicket: "Read Ticket Loudly",
      downloadReceipt: "Download Receipt",
      newBooking: "Book Another Ticket",
      autoResetMsg: "Screen resets in {seconds} seconds"
    },

    // Help Modal
    helpModal: {
      title: "BusMitra Voice Guide & Assistance",
      close: "Close Guide",
      intro: "BusMitra is specially created for everyone to travel easily without typing or complex apps. Just speak naturally in your mother tongue.",
      commandsHeader: "Voice Commands You Can Say Anytime:",
      commands: [
        { cmd: "'Repeat' / 'మళ్లీ చెప్పు' / 'दोहराएं'", desc: "Repeats what the assistant just announced." },
        { cmd: "'Back' / 'వెనక్కి' / 'वापस'", desc: "Goes back to the previous question." },
        { cmd: "'Cancel' / 'రద్దు చేయి' / 'रद्द करें'", desc: "Cancels the journey and returns to start." },
        { cmd: "'Help' / 'సహాయం' / 'मदद'", desc: "Opens this easy instruction guide." }
      ],
      destinationTips: "Speaking your destination:",
      destinationExamples: "Say 'Secunderabad vellali', 'Secunderabad', 'Gachibowli', or 'Airport'. You can speak naturally.",
      ticketTips: "Selecting tickets by voice:",
      ticketExamples: "Say 'two tickets', 'rendu tickets', 'okati', or 'do ticket'.",
      paymentTips: "Choosing payment:",
      paymentExamples: "Say 'Cash' or 'UPI' to proceed."
    }
  },

  te: {
    appTitle: "బస్ మిత్ర",
    appSubtitle: "వాయిస్ ఆధారిత స్మార్ట్ బస్ స్టాప్ అసిస్టెంట్",
    tagline: "మాట్లాడండి చాలు. బస్సు తెలుసుకోండి. టికెట్ పొందండి. సులభంగా ప్రయాణించండి.",
    currentStopPrefix: "ప్రస్తుత బస్ స్టాప్",
    kioskIdPrefix: "కియోస్క్ ఐడి",
    listening: "వింటున్నాను... దయచేసి మాట్లాడండి",
    speaking: "మాట్లాడుతున్నాను...",
    readyToListen: "మైక్ నొక్కండి లేదా మాట్లాడండి",
    micPermissionDenied: "మైక్రోఫోన్ అనుమతి నిలిపివేయబడింది. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతించండి లేదా పెద్ద బటన్లను తాకండి.",
    speechNotSupported: "మీ బ్రౌజర్‌లో వాయిస్ రికగ్నిషన్ అందుబాటులో లేదు. స్క్రీన్ పై ఉన్న పెద్ద బటన్లు పూర్తిగా పనిచేస్తాయి!",
    voiceCommandsTip: "'మళ్లీ చెప్పు', 'వెనక్కి', 'రద్దు చేయి', 'సహాయం' అని ఎప్పుడైనా అనవచ్చు",

    // Conversational Prompts for Text-to-Speech
    prompts: {
      langSelect: "బస్ మిత్రకు స్వాగతం! మీరు ఏ భాషలో మాట్లాడాలనుకుంటున్నారు? తెలుగు, హిందీ లేదా ఇంగ్లీష్?",
      langConfirmed: "మీరు తెలుగు ఎంచుకున్నారు. బస్ మిత్రకు స్వాగతం!",

      pickupLocation: "మీరు అమీర్‌పేట్ బస్ స్టాప్ వద్ద ఉన్నారు. మీరు ఎక్కడికి వెళ్లాలనుకుంటున్నారు?",
      confirmDestination: "మీ గమ్యస్థానం {dest}. ఇది సరైనదేనా? అవును అయితే 'అవును' అనండి, మార్చాలనుకుంటే 'కాదు' అనండి.",

      busDiscovery: "సికింద్రాబాద్ లేదా {dest} వైపు వెళ్లే బస్సులు {count} ఉన్నాయి. తర్వాతి బస్సు నంబర్ {route}, సుమారు {mins} నిమిషాల్లో చేరుకుంటుంది. మీరు ఇతర బస్సుల సమయాలు వినాలనుకుంటున్నారా లేదా టికెట్ కొనాలనుకుంటున్నారా?",
      otherBuses: "{dest} వైపు వెళ్లే ఇతర బస్సులు: {list}. వీటిలో ఏ బస్సుకైనా టికెట్ తీసుకోవాలనుకుంటున్నారా?",
      networkErrorNotice: "గమనిక: నెట్‌వర్క్ సమస్య కారణంగా లైవ్ ట్రాకింగ్ తాత్కాలికంగా అందుబాటులో లేదు. షెడ్యూల్ చేసిన సమయాలు మాత్రమే చూపబడుతున్నాయి.",

      askTickets: "మీరు టికెట్ కొనాలనుకుంటున్నారా? మీకు ఎన్ని టిక్కెట్లు కావాలి? మీరు 'రెండు టిక్కెట్లు' అని చెప్పవచ్చు లేదా స్క్రీన్‌పై ఎంచుకోవచ్చు.",
      confirmFare: "{dest}కు {count} టిక్కెట్లు. మొత్తం ఛార్జీ ₹{amount}. మీరు నగదు లేదా యూపీఐ (UPI) ద్వారా చెల్లించాలనుకుంటున్నారా?",

      cashInsert: "దయచేసి క్రింద ఉన్న క్యాష్ స్లాట్‌లో నోట్లను వేయండి. ₹10, ₹20, ₹50, ₹100, ₹200 మరియు ₹500 నోట్లు ఆమోదించబడతాయి.",
      upiScan: "దయచేసి మీ ఫోన్‌లోని గూగుల్ పే, ఫోన్‌పే లేదా పేటీఎం ద్వారా ఈ క్యూఆర్ కోడ్‌ను స్కాన్ చేయండి.",
      paymentFailed: "చెల్లింపు పూర్తి కాలేదు. టికెట్ జారీ కాలేదు. మీరు మళ్లీ ప్రయత్నించాలనుకుంటున్నారా లేదా నగదు చెల్లించాలనుకుంటున్నారా?",

      ticketReady: "మీ టిక్కెట్లు సిద్ధమయ్యాయి. దయచేసి క్రింది స్లాట్ నుండి సేకరించండి. మీ బస్సు {mins} నిమిషాల్లో వస్తుంది. మీ ప్రయాణం సుఖమయం కావాలని కోరుకుంటున్నాము!",

      unclearSpeech: "క్షమించండి, మీరు చెప్పింది అర్థం కాలేదు. దయచేసి కొంచెం నెమ్మదిగా లేదా మళ్లీ మాట్లాడండి.",
      noisyEnvironment: "క్షమించండి, చుట్టూ శబ్దం ఎక్కువగా ఉంది. దయచేసి కొంచెం గట్టిగా మరియు స్పష్టంగా మాట్లాడండి.",
      helpInfo: "బస్ మిత్ర ఉపయోగించడం చాలా సులభం. మీరు సహజంగా మాట్లాడవచ్చు. గమ్యస్థానం పేరు, టిక్కెట్ల సంఖ్య చెప్పండి లేదా స్క్రీన్ నొక్కండి."
    },

    // Navigation and Voice Controls
    controls: {
      repeat: "మళ్లీ చెప్పు",
      repeatVoice: "'మళ్లీ చెప్పు' అనండి",
      back: "వెనక్కి",
      backVoice: "'వెనక్కి' అనండి",
      cancel: "రద్దు చేయి",
      cancelVoice: "'రద్దు' అనండి",
      help: "వాయిస్ సహాయం",
      helpVoice: "'సహాయం' అనండి",
      reset: "కొత్త ప్రయాణం",
      startVoice: "మాట్లాడటానికి నొక్కండి",
      stopVoice: "ఆపండి",
      yes: "అవును, సరిగ్గా ఉంది",
      no: "కాదు, మార్చండి"
    },

    // Step 1: Language Selection UI
    langStep: {
      heading: "బస్ మిత్రకు స్వాగతం! • Welcome to BusMitra!",
      subheading: "మీరు ఏ భాషలో మాట్లాడాలనుకుంటున్నారు? ఎంచుకోండి లేదా మాట్లాడండి:",
      teName: "తెలుగు",
      teSub: "తెలంగాణ ప్రాంతీయ తెలుగు",
      hiName: "हिन्दी",
      hiSub: "हिन्दी बोलचाल",
      enName: "English",
      enSub: "భారతీయ ఇంగ్లీష్"
    },

    // Step 2: Destination & Confirmation UI
    destinationStep: {
      heading: "మీరు ఎక్కడికి వెళ్లాలనుకుంటున్నారు?",
      subheading: "మీ గమ్యస్థానాన్ని చెప్పండి లేదా కింద ఉన్న ముఖ్యమైన స్టాప్‌పై నొక్కండి:",
      confirmHeading: "ఇది మీ గమ్యస్థానమేనా?",
      confirmQuestion: "మీరు చెప్పిన ఊరు/స్టాప్",
      yesBtn: "అవును, సరిగ్గా ఉంది (ముందుకు వెళ్లండి)",
      noBtn: "కాదు, వేరే గమ్యస్థానం చెప్పండి",
      popularStops: "అమీర్‌పేట్ నుండి ముఖ్యమైన గమ్యస్థానాలు",
      searchPlaceholder: "లేదా స్టాప్ పేరు టైప్ చేయండి (ఉదా: సికింద్రాబాద్)..."
    },

    // Step 3: Bus Discovery UI
    routes: {
      heading: "బస్సులు - గమ్యం:",
      subheading: "అమీర్‌పేట్ బస్ స్టాప్ నుండి అందుబాటులో ఉన్న బస్సులు:",
      simulatedNotice: "సిమ్యులేటెడ్ లైవ్ బస్ ట్రాకింగ్",
      networkErrorBadge: "లైవ్ ట్రాకింగ్ నెట్‌వర్క్ లేదు (షెడ్యూల్ చూపబడుతోంది)",
      arrivingIn: "చేరుకునే సమయం",
      minutes: "నిమిషాల్లో",
      platform: "ప్లాట్‌ఫారమ్",
      farePerTicket: "ఒక టికెట్ ఛార్జీ",
      crowd: "రద్దీ",
      via: "రూటు",
      selectBus: "ఈ బస్సుకు టికెట్ తీసుకోండి",
      readOtherBuses: "మిగతా బస్సుల సమయాలు వినండి",
      noBuses: "ఈ గమ్యస్థానానికి ప్రస్తుతం బస్సులు లేవు.",
      networkToggleOn: "నెట్‌వర్క్ ఆఫ్‌లైన్ మోడ్ (పరీక్షించండి)",
      networkToggleOff: "సిమ్యులేటెడ్ లైవ్ జీపీఎస్ మోడ్"
    },

    // Step 4: Ticket Booking UI
    tickets: {
      heading: "మీకు ఎన్ని టిక్కెట్లు కావాలి?",
      subheading: "ప్రయాణ గమ్యం:",
      route: "బస్ నంబర్",
      singleFare: "ఒక టికెట్ ఛార్జీ",
      totalFare: "మొత్తం ఛార్జీ",
      ticketCount: "ప్రయాణికుల సంఖ్య",
      proceedToPayment: "చెల్లింపు విధానాన్ని ఎంచుకోండి (₹{amount})"
    },

    // Step 5: Payment UI
    payment: {
      heading: "చెల్లింపు విధానాన్ని ఎంచుకోండి",
      subheading: "సులభమైన, సురక్షితమైన కియోస్క్ చెల్లింపు",
      totalDue: "మొత్తం చెల్లించవలసిన ఛార్జీ",
      upiTitle: "క్యూఆర్ కోడ్ ద్వారా యూపీఐ (UPI)",
      upiDesc: "Google Pay, PhonePe, Paytm",
      upiScanText: "మీ మొబైల్ ఫోన్ ద్వారా ఈ క్యూఆర్ కోడ్‌ను స్కాన్ చేయండి:",
      cashTitle: "నగదు స్లాట్ (Cash Deposit)",
      cashDesc: "కరెన్సీ నోట్లను వేయండి (₹10, ₹20, ₹50, ₹100, ₹200, ₹500)",
      cashInserted: "ఇప్పటివరకు వేసిన మొత్తం",
      cashRemaining: "ఇంకా వేయవలసినది",
      cashChange: "తిరిగి ఇచ్చే చిల్లర",
      insertNote: "నోటును ఎంచుకుని వేయండి:",
      simulateUpiSuccess: "యూపీఐ చెల్లింపు విజయవంతం చేయండి",
      simulatePaymentFail: "చెల్లింపు విఫలమైనట్లు చూపండి (టెస్ట్)",
      processingPayment: "చెల్లింపు పరిశీలించబడుతోంది...",
      cashInstructions: "సరైన మొత్తం వేయండి. మిగిలిన చిల్లర కింద నుండి ఆటోమేటిక్‌గా వస్తుంది."
    },

    // Step 6: Ticket Dispensing UI
    ticket: {
      heading: "టిక్కెట్లు సిద్ధమయ్యాయి! కింద సేకరించండి ⬇",
      subheading: "మీ బస్సు అమీర్‌పేట్ బస్ స్టాప్‌కు చేరుకుంటోంది. సుఖవంతమైన ప్రయాణం కలగాలని కోరుకుంటున్నాము!",
      authority: "తెలంగాణ రాష్ట్ర రోడ్డు రవాణా సంస్థ (TGSRTC)",
      service: "బస్ మిత్ర స్మార్ట్ ప్యాసింజర్ కియోస్క్",
      ticketId: "టికెట్ సంఖ్య / PNR",
      issueTime: "జారీ చేసిన సమయం",
      origin: "బయలుదేరే స్టాప్",
      destination: "గమ్యస్థానం",
      routeNo: "బస్ నంబర్",
      busType: "బస్సు రకం",
      passengers: "ప్రయాణికులు",
      amountPaid: "చెల్లించిన మొత్తం",
      paymentMode: "చెల్లింపు విధానం",
      status: "ధృవీకరించబడింది (VALID)",
      simulatedGpsStatus: "సిమ్యులేటెడ్ బస్ ట్రాకింగ్",
      busStatusText: "బస్సు {bus} దాదాపు {km} కి.మీ దూరంలో ఉంది, ప్రస్తుతం {landmark} వద్ద ఉంది",
      printTicket: "టికెట్ ప్రింట్ చేయండి",
      audioTicket: "టికెట్ వివరాలు వినండి",
      downloadReceipt: "రసీదు డౌన్‌లోడ్",
      newBooking: "మరొక టికెట్ తీసుకోండి",
      autoResetMsg: "{seconds} సెకన్లలో హోమ్ స్క్రీన్‌కు వెళుతుంది"
    },

    // Help Modal
    helpModal: {
      title: "బస్ మిత్ర సహాయం మరియు వాయిస్ గైడ్",
      close: "మూసివేయి",
      intro: "స్మార్ట్‌ఫోన్ యాప్‌లు తెలియకపోయినా, చదవడం రాకపోయినా ఎవరైనా సులభంగా బస్సు టికెట్ తీసుకునేలా బస్ మిత్ర రూపొందించబడింది. మీ మాతృభాషలో సహజంగా మాట్లాడండి చాలు.",
      commandsHeader: "ఎప్పుడైనా చెప్పగల వాయిస్ ఆదేశాలు:",
      commands: [
        { cmd: "'మళ్లీ చెప్పు' (Repeat)", desc: "అసిస్టెంట్ చెప్పిన మాటలను మళ్లీ వినిపిస్తుంది." },
        { cmd: "'వెనక్కి' (Back)", desc: "మునుపటి ప్రశ్నకు వెళుతుంది." },
        { cmd: "'రద్దు చేయి' (Cancel)", desc: "ప్రస్తుత ప్రయాణాన్ని రద్దు చేసి మొదటికి వస్తుంది." },
        { cmd: "'సహాయం' (Help)", desc: "ఈ సహాయ మార్గదర్శిని తెరుస్తుంది." }
      ],
      destinationTips: "మీ గమ్యస్థానాన్ని చెప్పడం:",
      destinationExamples: "'సికింద్రాబాద్ వెళ్ళాలి', 'సికింద్రాబాద్', 'గచ్చిబౌలి', 'హైటెక్ సిటీ' లేదా 'ఎయిర్‌పోర్ట్' అని అనండి.",
      ticketTips: "టిక్కెట్లు అడగడం:",
      ticketExamples: "'ఒకటి', 'రెండు టిక్కెట్లు' లేదా 'రెండు' అని చెప్పండి.",
      paymentTips: "చెల్లింపు ఎంచుకోవడం:",
      paymentExamples: "'నగదు' లేదా 'యూపీఐ' అని మాట్లాడండి."
    }
  },

  hi: {
    appTitle: "बस मित्र",
    appSubtitle: "वाइस-फर्स्ट स्मार्ट बस स्टॉप सहायक",
    tagline: "बस बोलें। बस जानें। टिकट पाएं। आसानी से यात्रा करें।",
    currentStopPrefix: "वर्तमान बस स्टॉप",
    kioskIdPrefix: "कियोस्क आईडी",
    listening: "सुन रहा हूँ... कृपया बोलिए",
    speaking: "बोल रहा हूँ...",
    readyToListen: "माइक दबाएं या बोलें",
    micPermissionDenied: "माइक्रोफ़ोन अनुमति बंद है। कृपया ब्राउज़र सेटिंग्स में चालू करें या बड़े बटनों का उपयोग करें।",
    speechNotSupported: "आपके ब्राउज़र में वाइस रिकग्निशन उपलब्ध नहीं है। स्क्रीन पर बड़े बटन पूरी तरह से सक्रिय हैं!",
    voiceCommandsTip: "किसी भी समय बोलें: 'दोहराएं', 'वापस', 'रद्द करें', 'मदद'",

    // Conversational Prompts for Text-to-Speech
    prompts: {
      langSelect: "बस मित्र में आपका स्वागत है! आप किस भाषा में बात करना चाहते हैं? तेलुगु, हिन्दी या अंग्रेजी?",
      langConfirmed: "आपने हिन्दी चुनी है। बस मित्र में आपका स्वागत है!",

      pickupLocation: "आप अमीरपेट बस स्टॉप पर हैं। आप कहाँ जाना चाहते हैं?",
      confirmDestination: "आपकी मंज़िल {dest} है। क्या यह सही है? कृपया पुष्टि के लिए 'हाँ' बोलें, या बदलने के लिए 'नहीं' बोलें।",

      busDiscovery: "{dest} की ओर जाने वाली {count} बसें उपलब्ध हैं। अगली बस नंबर {route} लगभग {mins} मिनट में पहुंचेगी। क्या आप अन्य बसों के समय जानना चाहते हैं या टिकट खरीदना चाहते हैं?",
      otherBuses: "{dest} की ओर अन्य बसें हैं: {list}। क्या आप इनमें से कोई रूट चुनना चाहते हैं?",
      networkErrorNotice: "सूचना: नेटवर्क समस्या के कारण लाइव बस ट्रैकिंग अस्थायी रूप से अनुपलब्ध है। निर्धारित समय सारिणी दिखाई जा रही है।",

      askTickets: "क्या आप टिकट खरीदना चाहते हैं? आपको कितने टिकट चाहिए? आप 'दो टिकट' बोल सकते हैं या स्क्रीन पर चुन सकते हैं।",
      confirmFare: "{dest} के लिए {count} टिकट। कुल किराया ₹{amount} है। क्या आप नकद या यूपीआई द्वारा भुगतान करना चाहेंगे?",

      cashInsert: "कृपया नीचे दिए गए स्लॉट में नोट डालें। ₹10, ₹20, ₹50, ₹100, ₹200 और ₹500 के नोट स्वीकार्य हैं।",
      upiScan: "कृपया अपने फोन में गूगल पे, फोनपे या पेटीएम से इस क्यूआर कोड को स्कैन करें।",
      paymentFailed: "भुगतान पूरा नहीं हो सका। टिकट जारी नहीं हुआ है। क्या आप पुनः प्रयास करना चाहते हैं या नकद देना चाहेंगे?",

      ticketReady: "आपके टिकट तैयार हैं। कृपया नीचे दिए गए स्लॉट से प्राप्त करें। आपकी बस {mins} मिनट में आने वाली है। आपकी यात्रा मंगलमय हो!",

      unclearSpeech: "माफ़ कीजिए, मैं समझ नहीं पाया। कृपया धीरे बोलें या पुनः प्रयास करें।",
      noisyEnvironment: "माफ़ कीजिए, आसपास शोर अधिक है। कृपया थोड़ा तेज और स्पष्ट बोलें।",
      helpInfo: "बस मित्र का उपयोग बहुत आसान है। बस स्वाभाविक रूप से बोलें। मंज़िल का नाम या टिकटों की संख्या बोलें।"
    },

    // Navigation and Voice Controls
    controls: {
      repeat: "दोहराएं",
      repeatVoice: "'दोहराएं' बोलें",
      back: "वापस",
      backVoice: "'वापस' बोलें",
      cancel: "रद्द करें",
      cancelVoice: "'रद्द करें' बोलें",
      help: "वाइस सहायता",
      helpVoice: "'मदद' बोलें",
      reset: "नई यात्रा",
      startVoice: "बोलने के लिए दबाएं",
      stopVoice: "रोकें",
      yes: "हाँ, सही है",
      no: "नहीं, बदलें"
    },

    // Step 1: Language Selection UI
    langStep: {
      heading: "बस मित्र में आपका स्वागत है! • Welcome to BusMitra!",
      subheading: "आप किस भाषा में बात करना चाहते हैं? चुनें या बोलें:",
      teName: "తెలుగు",
      teSub: "तेलुगु (तेलंगाना क्षेत्रीय भाषा)",
      hiName: "हिन्दी",
      hiSub: "हिन्दी बोलचाल",
      enName: "English",
      enSub: "भारतीय अंग्रेजी"
    },

    // Step 2: Destination & Confirmation UI
    destinationStep: {
      heading: "आप आज कहाँ जाना चाहते हैं?",
      subheading: "अपनी मंज़िल का नाम बोलें या नीचे दिए गए स्टॉप पर टैप करें:",
      confirmHeading: "क्या यह आपकी सही मंज़िल है?",
      confirmQuestion: "क्या आपने कहा",
      yesBtn: "हाँ, सही है (आगे बढ़ें)",
      noBtn: "नहीं, मंज़िल बदलें",
      popularStops: "अमीरपेट से प्रमुख मंज़िलें",
      searchPlaceholder: "या मंज़िल का नाम टाइप करें (जैसे सिकंदराबाद)..."
    },

    // Step 3: Bus Discovery UI
    routes: {
      heading: "बसें - गंतव्य:",
      subheading: "अमीरपेट बस स्टॉप से उपलब्ध बसें:",
      simulatedNotice: "सिमुलेटेड लाइव बस ट्रैकिंग",
      networkErrorBadge: "लाइव ट्रैकिंग ऑफलाइन (समय सारिणी)",
      arrivingIn: "पहुंचने में",
      minutes: "मिनट",
      platform: "प्लेटफ़ॉर्म",
      farePerTicket: "प्रति टिकट किराया",
      crowd: "भीड़",
      via: "रूट",
      selectBus: "इस बस के लिए टिकट बुक करें",
      readOtherBuses: "अन्य बसों के समय सुनें",
      noBuses: "इस मंज़िल के लिए वर्तमान में कोई बस उपलब्ध नहीं है।",
      networkToggleOn: "नेटवर्क ऑफलाइन मोड (परीक्षण)",
      networkToggleOff: "सिमुलेटेड लाइव जीपीएस मोड"
    },

    // Step 4: Ticket Booking UI
    tickets: {
      heading: "आपको कितने टिकट चाहिए?",
      subheading: "यात्रा गंतव्य:",
      route: "बस नंबर",
      singleFare: "प्रति टिकट किराया",
      totalFare: "कुल किराया",
      ticketCount: "यात्रियों की संख्या",
      proceedToPayment: "भुगतान का तरीका चुनें (₹{amount})"
    },

    // Step 5: Payment UI
    payment: {
      heading: "भुगतान का तरीका चुनें",
      subheading: "सरल, संपर्क रहित कियोस्क भुगतान",
      totalDue: "कुल देय राशि",
      upiTitle: "क्यूआर कोड द्वारा यूपीआई (UPI)",
      upiDesc: "Google Pay, PhonePe, Paytm, BHIM",
      upiScanText: "अपने स्मार्टफोन से यह क्यूआर कोड स्कैन करें:",
      cashTitle: "कैश डिपॉजिट स्लॉट (Cash Slot)",
      cashDesc: "करेंसी नोट डालें (₹10, ₹20, ₹50, ₹100, ₹200, ₹500)",
      cashInserted: "अब तक जमा की गई राशि",
      cashRemaining: "शेष देय राशि",
      cashChange: "वापस मिलने वाला छुट्टा",
      insertNote: "नोट चुनने के लिए क्लिक करें:",
      simulateUpiSuccess: "यूपीआई भुगतान सफल करें",
      simulatePaymentFail: "भुगतान विफलता दिखाएं (टेस्ट)",
      processingPayment: "भुगतान सत्यापित हो रहा है...",
      cashInstructions: "सटीक या अधिक राशि डालें। बाकी छुट्टे पैसे नीचे से मिल जाएंगे।"
    },

    // Step 6: Ticket Dispensing UI
    ticket: {
      heading: "टिकट तैयार हैं! नीचे स्लॉट से प्राप्त करें ⬇",
      subheading: "आपकी बस अमीरपेट बस स्टॉप पर आ रही है। आपकी यात्रा मंगलमय हो!",
      authority: "तेलंगाना राज्य सड़क परिवहन निगम (TGSRTC)",
      service: "बस मित्र स्मार्ट पैसेंजर कियोस्क",
      ticketId: "टिकट संख्या / PNR",
      issueTime: "जारी करने का समय",
      origin: "आरंभिक स्टॉप",
      destination: "गंतव्य",
      routeNo: "बस नंबर",
      busType: "बस प्रकार",
      passengers: "यात्री",
      amountPaid: "कुल भुगतान",
      paymentMode: "भुगतान माध्यम",
      status: "सत्यापित (VALID)",
      simulatedGpsStatus: "सिमुलेटेड बस ट्रैकिंग",
      busStatusText: "बस {bus} लगभग {km} किमी दूर है, वर्तमान में {landmark} के पास है",
      printTicket: "टिकट प्रिंट करें",
      audioTicket: "टिकट बोलकर सुनें",
      downloadReceipt: "रसीद डाउनलोड करें",
      newBooking: "एक और टिकट बुक करें",
      autoResetMsg: "{seconds} सेकंड में मुख्य स्क्रीन पर वापस जाएंगे"
    },

    // Help Modal
    helpModal: {
      title: "बस मित्र सहायता और वाइस गाइड",
      close: "बंद करें",
      intro: "बस मित्र सभी यात्रियों, विशेषकर बुजुर्गों और ग्रामीण यात्रियों के लिए बनाया गया है। बिना टाइप किए, केवल बोलकर टिकट प्राप्त करें।",
      commandsHeader: "किसी भी समय बोली जाने वाली वाइस कमांड्स:",
      commands: [
        { cmd: "'दोहराएं' (Repeat)", desc: "अंतिम बात को फिर से सुनाता है।" },
        { cmd: "'वापस' (Back)", desc: "पिछली स्क्रीन पर ले जाता है।" },
        { cmd: "'रद्द करें' (Cancel)", desc: "प्रक्रिया को रद्द कर नई यात्रा शुरू करता है।" },
        { cmd: "'मदद' (Help)", desc: "इस सहायता गाइड को खोलता है।" }
      ],
      destinationTips: "मंज़िल का नाम बोलना:",
      destinationExamples: "'सिकंदराबाद जाना है', 'सिकंदराबाद', 'गचीबोवली' या 'एयरपोर्ट' बोलें।",
      ticketTips: "टिकट संख्या चुनना:",
      ticketExamples: "'एक टिकट', 'दो टिकट' या 'दो' बोलें।",
      paymentTips: "भुगतान चुनना:",
      paymentExamples: "'कैश' या 'यूपीआई' बोलें।"
    }
  }
};
