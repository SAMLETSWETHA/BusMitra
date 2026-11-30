import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, 
  Minus, 
  Plus, 
  ArrowRight, 
  Bus, 
  MapPin, 
  Ticket, 
  CreditCard,
  Mic,
  Volume2,
  Banknote,
  QrCode
} from 'lucide-react';

export const TicketQuantityStep = () => {
  const {
    kioskConfig,
    selectedDestination,
    selectedRoute,
    ticketCount,
    setTicketCount,
    setPaymentMethod,
    setStep,
    speak,
    lang,
    t
  } = useApp();

  const baseFare = selectedRoute?.baseFare || 20;
  const totalAmount = baseFare * ticketCount;
  const originName = kioskConfig.name[lang] || kioskConfig.name.en;
  const destName = selectedDestination?.name[lang] || selectedDestination?.name.en;

  const handleIncrement = () => {
    if (ticketCount < 6) setTicketCount(ticketCount + 1);
  };

  const handleDecrement = () => {
    if (ticketCount > 1) setTicketCount(ticketCount - 1);
  };

  const handleProceedToPayment = (method = 'UPI') => {
    setPaymentMethod(method);
    setStep('PAYMENT');
  };

  const handleHearFare = () => {
    const prompt = t.prompts.confirmFare
      .replace('{count}', ticketCount)
      .replace('{dest}', destName)
      .replace('{amount}', totalAmount);
    speak(prompt);
  };

  return (
    <div className="ticket-quantity-container">
      {/* Machine Spoken Header Banner */}
      <div className="quantity-conversational-banner">
        <Volume2 size={26} className="speaker-icon" />
        <div className="convo-text">
          <span className="convo-sub">BusMitra Prompt:</span>
          <p className="convo-quote">
            "{t.prompts.confirmFare
              .replace('{count}', ticketCount)
              .replace('{dest}', destName)
              .replace('{amount}', totalAmount)}"
          </p>
        </div>
        <button
          type="button"
          className="audio-replay-tag-btn"
          onClick={handleHearFare}
          title="Replay Audio"
        >
          Replay
        </button>
      </div>

      <div className="ticket-builder-layout">
        {/* Left Side: Large Accessible Ticket Stepper for Elderly */}
        <div className="quantity-card">
          <div className="card-top-header">
            <Users size={28} className="users-icon" />
            <span className="card-header-title">{t.tickets.ticketCount}</span>
          </div>

          <div className="stepper-huge-control">
            <button
              type="button"
              className="stepper-btn minus"
              onClick={handleDecrement}
              disabled={ticketCount <= 1}
              aria-label="Decrease tickets"
            >
              <Minus size={40} />
            </button>

            <div className="stepper-display">
              <span className="stepper-number">{ticketCount}</span>
              <span className="stepper-label">
                {ticketCount === 1 ? 'Ticket' : 'Tickets'}
              </span>
            </div>

            <button
              type="button"
              className="stepper-btn plus"
              onClick={handleIncrement}
              disabled={ticketCount >= 6}
              aria-label="Increase tickets"
            >
              <Plus size={40} />
            </button>
          </div>

          {/* Quick Select Number Buttons */}
          <div className="quick-numbers-row">
            <span className="quick-label">Or Tap Number:</span>
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <button
                key={num}
                type="button"
                className={`quick-num-btn ${ticketCount === num ? 'selected' : ''}`}
                onClick={() => setTicketCount(num)}
              >
                {num}
              </button>
            ))}
          </div>

          {/* Voice Hint */}
          <div className="voice-input-hint-box">
            <Mic size={20} />
            <span>
              {lang === 'te'
                ? 'వాయిస్ ద్వారా చెప్పండి: "రెండు టిక్కెట్లు", "మూడు", "ఒకటి"'
                : lang === 'hi'
                ? 'वाइस से बोलें: "दो टिकट", "तीन", "एक टिकट"'
                : 'Or speak: "Two tickets", "Yes, two tickets", "Three"'}
            </span>
          </div>
        </div>

        {/* Right Side: Fare Breakdown & Direct Payment Method Choices */}
        <div className="fare-summary-card">
          <div className="summary-header">
            <Ticket size={24} />
            <h3>Journey & Fare Summary</h3>
          </div>

          <div className="summary-route-snippet">
            <div className="snippet-row">
              <span className="snippet-label">Origin:</span>
              <strong className="snippet-val">{originName}</strong>
            </div>
            <div className="snippet-row">
              <span className="snippet-label">Destination:</span>
              <strong className="snippet-val">{destName}</strong>
            </div>
            <div className="snippet-row">
              <span className="snippet-label">Selected Bus:</span>
              <strong className="snippet-val highlight">
                Bus {selectedRoute?.routeNumber} • Platform {selectedRoute?.platform}
              </strong>
            </div>
          </div>

          <div className="fare-calculation-box">
            <div className="calc-row">
              <span>{t.tickets.singleFare}:</span>
              <span>₹{baseFare}</span>
            </div>
            <div className="calc-row">
              <span>{t.tickets.ticketCount}:</span>
              <span>× {ticketCount}</span>
            </div>
            <div className="calc-divider"></div>
            <div className="calc-total-row">
              <span className="total-label">{t.tickets.totalFare}:</span>
              <span className="total-value">₹{totalAmount}</span>
            </div>
          </div>

          {/* Dual Payment Quick Action Buttons */}
          <div className="payment-decision-buttons">
            <button
              type="button"
              className="kiosk-btn primary pay-choice-btn upi-choice"
              onClick={() => handleProceedToPayment('UPI')}
            >
              <QrCode size={24} />
              <div className="choice-text">
                <span className="choice-main">Pay ₹{totalAmount} with UPI</span>
                <span className="choice-sub">GPay, PhonePe, Paytm QR</span>
              </div>
            </button>

            <button
              type="button"
              className="kiosk-btn secondary pay-choice-btn cash-choice"
              onClick={() => handleProceedToPayment('CASH')}
            >
              <Banknote size={24} />
              <div className="choice-text">
                <span className="choice-main">Pay ₹{totalAmount} with Cash</span>
                <span className="choice-sub">Insert currency notes into slot</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
