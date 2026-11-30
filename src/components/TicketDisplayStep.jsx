import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle, 
  Printer, 
  Volume2, 
  Download, 
  RotateCcw, 
  QrCode, 
  Bus, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Radio, 
  Sparkles 
} from 'lucide-react';

export const TicketDisplayStep = () => {
  const {
    activeTicket,
    selectedDestination,
    selectedRoute,
    handleResetJourney,
    speak,
    lang,
    t
  } = useApp();

  const [countdown, setCountdown] = useState(40);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleResetJourney();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [handleResetJourney]);

  const handleReadTicket = () => {
    if (!activeTicket) return;
    const readoutText = lang === 'te'
      ? `మీ టిక్కెట్లు సిద్ధమయ్యాయి. బస్సు నంబర్ ${activeTicket.routeNumber}, అమీర్‌పేట్ నుండి ${activeTicket.destinationStop}. ప్రయాణికులు ${activeTicket.ticketCount}. మొత్తం ఛార్జీ ₹${activeTicket.totalAmount}. బస్సు సుమారు ${activeTicket.simulatedMinutes} నిమిషాల్లో చేరుకుంటుంది. మీ ప్రయాణం సుఖమయం కావాలి!`
      : lang === 'hi'
      ? `आपके टिकट तैयार हैं। बस नंबर ${activeTicket.routeNumber}, अमीरपेट से ${activeTicket.destinationStop}। यात्री ${activeTicket.ticketCount}। कुल किराया ₹${activeTicket.totalAmount}। बस लगभग ${activeTicket.simulatedMinutes} मिनट में पहुंचेगी। शुभ यात्रा!`
      : `Your tickets are ready. Bus number ${activeTicket.routeNumber} to ${activeTicket.destinationStop}. ${activeTicket.ticketCount} passengers. Total fare ₹${activeTicket.totalAmount}. Your bus is expected in ${activeTicket.simulatedMinutes} minutes. Have a safe journey!`;
    speak(readoutText);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (!activeTicket) return;
    const content = `================================================
TELANGANA STATE ROAD TRANSPORT CORPORATION (TGSRTC)
BUSMITRA SMART TRANSIT KIOSK TICKET
================================================
Ticket PNR    : ${activeTicket.ticketId}
Date & Time   : ${activeTicket.issuedDate} ${activeTicket.issuedAt}
Pickup Stop   : ${activeTicket.pickupStop}
Destination   : ${activeTicket.destinationStop}
Bus Number    : ${activeTicket.routeNumber} (${activeTicket.busType})
Platform / Bay: Ameerpet ${activeTicket.platform}
Passengers    : ${activeTicket.ticketCount}
Total Fare    : ₹${activeTicket.totalAmount} (Paid via ${activeTicket.paymentMethod})
Status        : CONFIRMED & VALID
Arrival Time  : Approx ${activeTicket.simulatedMinutes} mins
Simulated GPS : ${activeTicket.simulatedGps?.currentLandmark}
================================================
Just Speak. Find Your Bus. Get Your Ticket. Travel Easily.
Have a safe journey with TGSRTC & BusMitra!
================================================`;

    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${activeTicket.ticketId}-BusTicket.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (!activeTicket) return null;

  return (
    <div className="ticket-success-container">
      {/* Machine Spoken Header Announcement Banner */}
      <div className="ticket-convo-banner">
        <Volume2 size={32} className="speaker-icon" />
        <div className="convo-text">
          <span className="convo-tag">BusMitra Voice Announcement:</span>
          <p className="convo-speech">
            "{t.prompts.ticketReady.replace('{mins}', activeTicket.simulatedMinutes || '4')}"
          </p>
        </div>
        <button
          type="button"
          className="audio-replay-tag-btn"
          onClick={handleReadTicket}
          title="Replay announcement"
        >
          Replay
        </button>
      </div>

      <div className="ticket-display-layout">
        {/* Physical Bus Ticket Layout */}
        <div className="physical-ticket-card printable-ticket" id="physicalTicket">
          <div className="ticket-corp-header">
            <div className="corp-logo-row">
              <Bus size={30} className="corp-bus-icon" />
              <div>
                <h4 className="corp-title">{t.ticket.authority}</h4>
                <span className="corp-sub">{t.ticket.service}</span>
              </div>
            </div>
            <div className="ticket-valid-tag">
              <ShieldCheck size={16} />
              <span>{t.ticket.status}</span>
            </div>
          </div>

          <div className="ticket-pnr-row">
            <div>
              <span className="pnr-label">{t.ticket.ticketId}:</span>
              <strong className="pnr-code">{activeTicket.ticketId}</strong>
            </div>
            <div className="pnr-right">
              <span className="pnr-label">{t.ticket.issueTime}:</span>
              <span className="pnr-time">{activeTicket.issuedDate} • {activeTicket.issuedAt}</span>
            </div>
          </div>

          <div className="ticket-tear-line"></div>

          {/* Journey Path */}
          <div className="ticket-journey-grid">
            <div className="journey-node">
              <span className="node-label">{t.ticket.origin}</span>
              <strong className="node-name">{activeTicket.pickupStop}</strong>
              <span className="node-platform">Platform: {activeTicket.platform}</span>
            </div>

            <div className="journey-arrow-col">
              <span className="journey-bus-badge">Bus {activeTicket.routeNumber}</span>
              <span className="journey-arrow">➔</span>
            </div>

            <div className="journey-node dest-node">
              <span className="node-label">{t.ticket.destination}</span>
              <strong className="node-name">{activeTicket.destinationStop}</strong>
              <span className="node-type">{activeTicket.busType}</span>
            </div>
          </div>

          {/* Fare & Passenger Breakdown */}
          <div className="ticket-fare-grid">
            <div className="fare-box-item">
              <span className="fb-label">{t.ticket.passengers}</span>
              <strong className="fb-val">{activeTicket.ticketCount} Passenger(s)</strong>
            </div>
            <div className="fare-box-item">
              <span className="fb-label">{t.ticket.paymentMode}</span>
              <strong className="fb-val">{activeTicket.paymentMethod} (Confirmed)</strong>
            </div>
            <div className="fare-box-item total-highlight">
              <span className="fb-label">{t.ticket.amountPaid}</span>
              <strong className="fb-val">₹{activeTicket.totalAmount}</strong>
            </div>
          </div>

          {/* Simulated Live Bus Arrival Banner */}
          <div className="ticket-live-bus-card">
            <div className="live-pill">
              <Radio size={14} className="animate-pulse" />
              <span>{t.ticket.simulatedGpsStatus}</span>
            </div>
            <p className="live-bus-text">
              Bus {activeTicket.routeNumber} is approaching Ameerpet in ~{activeTicket.simulatedMinutes} mins ({activeTicket.simulatedGps?.currentLandmark})
            </p>
          </div>

          {/* Barcode & QR Code */}
          <div className="ticket-barcode-section">
            <div className="ticket-qr-box">
              <QrCode size={64} />
            </div>
            <div className="ticket-barcode-lines">
              <div className="barcode-graphic">
                ||| | |||| | |||||| || | |||| ||| |||| | ||| ||||| || |
              </div>
              <span className="barcode-number">*{activeTicket.ticketId}*</span>
            </div>
          </div>

          <div className="ticket-footer-disclaimer">
            <span>BusMitra Smart Transit • Retain ticket for inspection • Have a safe journey</span>
          </div>
        </div>

        {/* Action Controls Side Panel */}
        <div className="ticket-actions-sidepanel">
          <div className="actions-header">
            <Sparkles size={22} className="sparkle-icon" />
            <h3>Ticket Operations</h3>
          </div>

          <button
            type="button"
            className="kiosk-action-btn primary"
            onClick={handlePrint}
          >
            <Printer size={24} />
            <span>{t.ticket.printTicket}</span>
          </button>

          <button
            type="button"
            className="kiosk-action-btn secondary"
            onClick={handleReadTicket}
          >
            <Volume2 size={24} />
            <span>{t.ticket.audioTicket}</span>
          </button>

          <button
            type="button"
            className="kiosk-action-btn secondary"
            onClick={handleDownload}
          >
            <Download size={24} />
            <span>{t.ticket.downloadReceipt}</span>
          </button>

          <div className="reset-countdown-box">
            <span className="countdown-text">
              {t.ticket.autoResetMsg.replace('{seconds}', countdown)}
            </span>
            <div className="countdown-bar">
              <div 
                className="countdown-fill" 
                style={{ width: `${(countdown / 40) * 100}%` }}
              ></div>
            </div>
          </div>

          <button
            type="button"
            className="kiosk-action-btn reset-btn"
            onClick={handleResetJourney}
          >
            <RotateCcw size={22} />
            <span>{t.ticket.newBooking}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
