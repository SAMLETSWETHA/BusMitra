BusMitra (బస్ మిత్ర)

A voice-first smart bus stop assistant for senior citizens and first-time smartphone users in India.

BusMitra lets a passenger say where they want to go, in Telugu, Hindi or English, and hear which bus is coming, how long it will take, and get a ticket. Every step also works by touch, so nobody is forced to use voice.

Built for the Scaler x Flow Build for Bharat hackathon (theme: One idea. A voice-first India.). Note: All bus, route and ticket data in this prototype is mock data. No real transport APIs or payments are used.

1. The problem

Millions of elders and first-time phone users own a smartphone but cannot use transport apps. Bus apps need typing, map reading and many menus. These passengers wait at stops not knowing which bus to take, how late it is, or where to get down. They depend on strangers, miss buses, or avoid travelling alone.

2. The solution

BusMitra works like a talking kiosk at the bus stop:

The passenger speaks (or taps) their destination, for example "Secunderabad vellali".
BusMitra understands it, confirms it aloud, and announces the next buses and their arrival times.
The passenger books a ticket by saying or tapping "yes".
A simulated live tracker announces when the bus is near.

Why voice: the passenger already knows where they want to go. The screen is the barrier, not the destination. Voice removes reading, typing and menu navigation.

3. Features
Three languages: Telugu, Hindi, English, selectable by voice or touch
Voice or touch for every step: a voice ON/OFF toggle switches modes at any time without losing progress
Spoken announcements: every message is spoken aloud and also shown as large text
Voice commands: "repeat", "back", "cancel", "help" work at any step (in the chosen language)
Smart destination matching: handles mixed-language speech and spelling or accent variations
Bus information: number of buses, next bus number, arrival time in minutes
Mock ticket booking: quantity, mock payment, ticket with QR code
Simulated live bus tracking with spoken alerts
Help modal that explains how to use the kiosk
Fallbacks: microphone denied or speech unsupported leads to a notice and touch mode
4. Architecture

BusMitra is a front-end-only single-page app. There is no backend and no database. All state lives in the browser, and all data comes from local mock files.

speaks
taps
spoken reply
rendered screen
Passenger
Web Speech APISpeechRecognition
React UI Components
Destination matcheraliases + fuzzy match
AppContextglobal state and stepmachine
Mock datastops, routes, buses, fares
Web Speech APIspeechSynthesis
Layers
Layer	Responsibility
UI components (src/components)	One component per step, plus header, floating voice bar and help modal
State and flow (src/context/AppContext)	Holds the current step, language, font size, voice on/off, selected destination, route, quantity and ticket
Speech input	Browser Web Speech API converts spoken words to text (te-IN, hi-IN, en-IN)
Matching	Maps the transcript to a known destination using aliases in all three languages, ignoring filler words
Speech output	Browser speechSynthesis reads replies aloud in the chosen language
Mock data	Local data for destinations, stops, routes and arrival times
Screen flow (step machine)

App.jsx shows one screen at a time based on the step value:

LANG_SELECT  ->  DESTINATION_SELECT  ->  DESTINATION_CONFIRM  ->  ROUTE_SELECT
                                                                        |
                    TICKET_SUCCESS  <-  PAYMENT  <-  TICKET_QUANTITY
Step	What the user does	What BusMitra does
LANG_SELECT	Chooses Telugu, Hindi or English	Saves the language for all later speech
DESTINATION_SELECT	Says or taps a destination	Listens, shows the live transcript, matches it
DESTINATION_CONFIRM	Says or taps yes / no	Reads the destination back to avoid mistakes
ROUTE_SELECT	Chooses a bus	Announces the number of buses and the next arrival
TICKET_QUANTITY	Chooses the number of tickets	Calculates the fare
PAYMENT	Confirms	Runs a mock payment
TICKET_SUCCESS	Views the ticket	Shows the ticket with QR code and simulated tracking
5. How errors are handled
Situation	Behaviour
Nothing heard or loud background noise	Asks the user to try again, and the touch options stay visible
Accent or spelling mismatch	Fuzzy matching against aliases, then asks "Did you say ...?"
Mixed languages in one sentence	Filler and carrier words are ignored, only the place name is matched
Microphone denied or speech unsupported	Browser support alert is shown and the app continues in touch mode
User says "repeat" or "help"	Replays the last announcement or opens the help modal
Security	The app never asks for a PIN, OTP or password by voice
6. Tech stack
Tool	Purpose
React	Component-based UI
Vite	Dev server and production build
JavaScript (JSX)	Application code
CSS	Large-text, high-contrast kiosk styling
Web Speech API (SpeechRecognition, speechSynthesis)	Voice input and spoken output, no API keys needed
Mock data (local)	Stops, routes, arrivals and fares
Docker + nginx	Optional containerised build that serves the static app
Google Antigravity IDE	AI-assisted development
7. Data

All data is mock, stored in the project, with no external calls.

Data	Description
Destinations	A fixed set of Hyderabad destinations (for example Secunderabad Railway Station, Charminar), each with aliases in Telugu, Hindi and English script plus common misspellings
Pickup stop	Ameerpet Bus Stop (kiosk ID BM-HYD-AMP-01)
Routes and buses	Route numbers (for example 10H), number of buses, arrival times in minutes
Fares	Fixed mock fare per ticket

Real-world replacement: in production, this data would come from the transport authority's live GPS and schedule feed (for example, TGSRTC), a ticketing API and a payment gateway.

8. Getting started
Requirements
Node.js 18 or newer
Google Chrome (recommended, because voice recognition works best there)
A microphone (optional, since touch mode works without it)
Option A: Run locally
bash
git clone https://github.com/YOUR-USERNAME/busmitra.git
cd busmitra
npm install
npm run dev -- --host --port 3000

Open http://localhost:3000 in Chrome and allow microphone access.

Option B: Run with Docker
bash
docker compose up --build

Open http://localhost:3000.

The Dockerfile uses a multi-stage build: Node builds the app, then nginx serves the static files on port 80, which is mapped to host port 3000.

Production build
bash
npm run build
npm run preview
9. Environment variables

None. No API keys or secrets are needed. The app uses only browser APIs and local mock data.

10. How to use (demo walkthrough)
Open the app and choose Telugu, Hindi or English.
Tap the microphone and say a destination, for example "Secunderabad vellali". You can also tap a destination instead.
BusMitra reads the destination back. Say "yes" (Avunu / Haan) or tap Yes.
Listen to the announcement: how many buses go there and when the next one arrives.
Choose Book Next Bus, pick the number of tickets, and confirm the mock payment.
View your ticket with its QR code and follow the simulated tracking alerts.

Useful voice commands at any time: repeat, back, cancel, help. Use the speaker toggle to turn voice off and use touch only.

11. Project structure
busmitra/
├── src/
│   ├── App.jsx                  # Step controller (shows one screen at a time)
│   ├── main.jsx                 # App entry point
│   ├── context/
│   │   └── AppContext.jsx       # Global state, language, voice and flow logic
│   └── components/
│       ├── Header.jsx
│       ├── VoiceFloatingBar.jsx # Mic button, live transcript, voice commands
│       ├── LanguageSelectionStep.jsx
│       ├── WelcomeStep.jsx      # Destination selection
│       ├── DestinationConfirmStep.jsx
│       ├── RouteSelectionStep.jsx
│       ├── TicketQuantityStep.jsx
│       ├── PaymentStep.jsx
│       ├── TicketDisplayStep.jsx
│       ├── HelpModal.jsx
│       └── BrowserSupportAlert.jsx
├── index.html
├── package.json
├── vite.config.js
├── Dockerfile
├── docker-compose.yml
└── README.md

<img width="1497" height="730" alt="image" src="https://github.com/user-attachments/assets/f16f6bc3-f914-4414-ba51-0e4d91523c59" />
