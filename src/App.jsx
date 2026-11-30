import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { VoiceFloatingBar } from './components/VoiceFloatingBar';
import { LanguageSelectionStep } from './components/LanguageSelectionStep';
import { WelcomeStep } from './components/WelcomeStep';
import { DestinationConfirmStep } from './components/DestinationConfirmStep';
import { RouteSelectionStep } from './components/RouteSelectionStep';
import { TicketQuantityStep } from './components/TicketQuantityStep';
import { PaymentStep } from './components/PaymentStep';
import { TicketDisplayStep } from './components/TicketDisplayStep';
import { HelpModal } from './components/HelpModal';
import { BrowserSupportAlert } from './components/BrowserSupportAlert';

const KioskContent = () => {
  const { step, fontSize } = useApp();

  return (
    <div className={`kiosk-shell font-${fontSize}`}>
      {/* Kiosk Status & Terminal Header */}
      <Header />

      {/* Browser Speech Fallback Notice if mic permission or STT is blocked */}
      <BrowserSupportAlert />

      {/* Main Kiosk Interactive Work Area */}
      <main className="kiosk-main-content">
        {step === 'LANG_SELECT' && <LanguageSelectionStep />}
        {step === 'DESTINATION_SELECT' && <WelcomeStep />}
        {step === 'DESTINATION_CONFIRM' && <DestinationConfirmStep />}
        {step === 'ROUTE_SELECT' && <RouteSelectionStep />}
        {step === 'TICKET_QUANTITY' && <TicketQuantityStep />}
        {step === 'PAYMENT' && <PaymentStep />}
        {step === 'TICKET_SUCCESS' && <TicketDisplayStep />}
      </main>

      {/* Floating Bottom Voice Control Bar */}
      <VoiceFloatingBar />

      {/* Multilingual Voice Help Modal */}
      <HelpModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <KioskContent />
    </AppProvider>
  );
}

export default App;
