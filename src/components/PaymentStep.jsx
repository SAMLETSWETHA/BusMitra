import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CreditCard, 
  Banknote, 
  QrCode, 
  CheckCircle, 
  AlertTriangle, 
  Loader2, 
  ShieldCheck, 
  Smartphone,
  Coins,
  RefreshCw,
  XCircle,
  Volume2
} from 'lucide-react';

export const PaymentStep = () => {
  const {
    selectedRoute,
    ticketCount,
    paymentMethod,
    setPaymentMethod,
    paymentStatus,
    setPaymentStatus,
    paymentErrorNotice,
    setPaymentErrorNotice,
    cashInserted,
    setCashInserted,
    completePaymentAndIssueTicket,
    simulatePaymentFailure,
    speak,
    lang,
    t
  } = useApp();

  const totalAmount = (selectedRoute?.baseFare || 20) * ticketCount;
  const [selectedTab, setSelectedTab] = useState(paymentMethod || 'UPI');
  const [changeAmount, setChangeAmount] = useState(0);

  useEffect(() => {
    if (paymentMethod) {
      setSelectedTab(paymentMethod);
    }
  }, [paymentMethod]);

  const currencyNotes = [10, 20, 50, 100, 200, 500];

  const handleInsertCash = (amount) => {
    const newTotal = cashInserted + amount;
    setCashInserted(newTotal);
    setPaymentErrorNotice(null);

    if (newTotal >= totalAmount) {
      const change = newTotal - totalAmount;
      setChangeAmount(change);
      setTimeout(() => {
        completePaymentAndIssueTicket('CASH');
      }, 1600);
    }
  };

  const handleSimulateUpi = () => {
    setPaymentErrorNotice(null);
    completePaymentAndIssueTicket('UPI');
  };

  const handleHearInstructions = () => {
    if (selectedTab === 'CASH') {
      speak(t.prompts.cashInsert);
    } else {
      speak(t.prompts.upiScan);
    }
  };

  const remainingCash = Math.max(0, totalAmount - cashInserted);

  return (
    <div className="payment-step-container">
      {/* Total Due Banner */}
      <div className="payment-hero-banner">
        <div className="due-info">
          <span className="due-label">{t.payment.totalDue}</span>
          <strong className="due-amount">₹{totalAmount}</strong>
          <span className="due-summary">
            ({ticketCount} tickets to {selectedRoute?.destinationStopId === 'STOP_SEC_01' ? 'Secunderabad' : 'Destination'} • Bus {selectedRoute?.routeNumber})
          </span>
        </div>
        <div className="payment-audio-help">
          <button
            type="button"
            className="audio-replay-tag-btn"
            onClick={handleHearInstructions}
            title="Listen to payment instructions"
          >
            <Volume2 size={18} />
            <span>Hear Instructions</span>
          </button>
        </div>
      </div>

      {/* Payment Failure Error Notice (Requirement 3: Payment failure) */}
      {paymentStatus === 'FAILED' && (
        <div className="payment-failed-alert-banner">
          <AlertTriangle size={28} className="fail-icon" />
          <div className="fail-text">
            <strong>Payment Failed: No ticket was issued</strong>
            <p>{paymentErrorNotice || t.prompts.paymentFailed}</p>
          </div>
          <div className="fail-actions">
            <button
              type="button"
              className="retry-btn primary"
              onClick={() => { setPaymentStatus('IDLE'); handleSimulateUpi(); }}
            >
              Retry UPI
            </button>
            <button
              type="button"
              className="retry-btn secondary"
              onClick={() => { setPaymentStatus('IDLE'); setSelectedTab('CASH'); setPaymentMethod('CASH'); }}
            >
              Switch to Cash
            </button>
          </div>
        </div>
      )}

      {/* Payment Method Selector Tabs */}
      <div className="payment-tabs-bar" role="tablist">
        <button
          type="button"
          className={`payment-tab-btn ${selectedTab === 'UPI' ? 'active' : ''}`}
          onClick={() => { setSelectedTab('UPI'); setPaymentMethod('UPI'); setPaymentErrorNotice(null); }}
          aria-selected={selectedTab === 'UPI'}
        >
          <QrCode size={28} />
          <div className="tab-text-group">
            <span className="tab-title">{t.payment.upiTitle}</span>
            <span className="tab-subtitle">Google Pay, PhonePe, Paytm, BHIM</span>
          </div>
        </button>

        <button
          type="button"
          className={`payment-tab-btn ${selectedTab === 'CASH' ? 'active' : ''}`}
          onClick={() => { setSelectedTab('CASH'); setPaymentMethod('CASH'); setPaymentErrorNotice(null); }}
          aria-selected={selectedTab === 'CASH'}
        >
          <Banknote size={28} />
          <div className="tab-text-group">
            <span className="tab-title">{t.payment.cashTitle}</span>
            <span className="tab-subtitle">Insert Currency Notes</span>
          </div>
        </button>
      </div>

      {/* Verifying Spinner Screen */}
      {paymentStatus === 'PROCESSING' ? (
        <div className="payment-verifying-card">
          <Loader2 size={56} className="spin-fast" />
          <h3>{t.payment.processingPayment}</h3>
          <p>
            {selectedTab === 'CASH'
              ? changeAmount > 0
                ? `Dispensing ₹${changeAmount} change from the slot... 🪙`
                : 'Validating deposited bills...'
              : 'Verifying UPI transaction with TGSRTC BusMitra transit gateway...'}
          </p>
        </div>
      ) : (
        <div className="payment-content-area">
          {selectedTab === 'UPI' ? (
            /* UPI Payment Simulation Screen */
            <div className="upi-simulation-grid">
              <div className="qr-code-box">
                <div className="qr-visual">
                  <svg viewBox="0 0 100 100" width="200" height="200" className="qr-svg">
                    <rect width="100" height="100" fill="#ffffff" />
                    <rect x="5" y="5" width="28" height="28" fill="#0f172a" rx="4" />
                    <rect x="9" y="9" width="20" height="20" fill="#ffffff" rx="2" />
                    <rect x="13" y="13" width="12" height="12" fill="#0284c7" rx="1" />

                    <rect x="67" y="5" width="28" height="28" fill="#0f172a" rx="4" />
                    <rect x="71" y="9" width="20" height="20" fill="#ffffff" rx="2" />
                    <rect x="75" y="13" width="12" height="12" fill="#0284c7" rx="1" />

                    <rect x="5" y="67" width="28" height="28" fill="#0f172a" rx="4" />
                    <rect x="9" y="71" width="20" height="20" fill="#ffffff" rx="2" />
                    <rect x="13" y="75" width="12" height="12" fill="#0284c7" rx="1" />

                    <rect x="38" y="10" width="8" height="8" fill="#0f172a" />
                    <rect x="50" y="14" width="10" height="6" fill="#0f172a" />
                    <rect x="38" y="24" width="12" height="8" fill="#0284c7" />
                    <rect x="10" y="38" width="16" height="8" fill="#0f172a" />
                    <rect x="30" y="38" width="8" height="8" fill="#0f172a" />
                    <rect x="44" y="38" width="16" height="16" fill="#0284c7" />
                    <rect x="65" y="38" width="10" height="10" fill="#0f172a" />
                    <rect x="80" y="40" width="14" height="14" fill="#0f172a" />
                    <rect x="38" y="60" width="12" height="10" fill="#0f172a" />
                    <rect x="55" y="60" width="14" height="14" fill="#0284c7" />
                    <rect x="75" y="60" width="20" height="10" fill="#0f172a" />
                    <rect x="38" y="76" width="16" height="16" fill="#0f172a" />
                    <rect x="60" y="78" width="12" height="14" fill="#0284c7" />
                    <rect x="78" y="78" width="14" height="14" fill="#0f172a" />
                  </svg>
                  <div className="qr-center-logo">
                    <span>UPI</span>
                  </div>
                </div>

                <div className="qr-merchant-info">
                  <span className="merchant-name">TGSRTC BusMitra Transit</span>
                  <span className="upi-id">UPI ID: tgsrtc.ameerpet@sbi</span>
                  <span className="scan-timer">Simulated QR Code (Valid for 04:30)</span>
                </div>
              </div>

              <div className="upi-details-col">
                <div className="upi-app-badges-row">
                  <span className="app-badge gpay">Google Pay</span>
                  <span className="app-badge phonepe">PhonePe</span>
                  <span className="app-badge paytm">Paytm</span>
                  <span className="app-badge bhim">BHIM UPI</span>
                </div>

                <p className="upi-guide-text">{t.payment.upiScanText}</p>

                <div className="upi-interactive-simulator">
                  <span className="sim-helper-text">
                    For kiosk prototype demonstration, click below to simulate passenger scanning:
                  </span>

                  <button
                    type="button"
                    className="kiosk-btn primary sim-upi-btn"
                    onClick={handleSimulateUpi}
                  >
                    <Smartphone size={24} />
                    <span>{t.payment.simulateUpiSuccess} (₹{totalAmount})</span>
                  </button>

                  {/* Payment Failure Simulation Button */}
                  <button
                    type="button"
                    className="simulate-failure-btn"
                    onClick={simulatePaymentFailure}
                  >
                    <XCircle size={18} />
                    <span>Test Payment Failure / Retry Flow</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Cash Deposit Simulation Screen */
            <div className="cash-simulation-grid">
              <div className="cash-status-card">
                <div className="bill-slot-visual">
                  <div className="slot-indicator-light green-light"></div>
                  <div className="physical-slot-slit">
                    <span className="slot-label">INSERT CURRENCY NOTES HERE ⬇</span>
                  </div>
                </div>

                <div className="cash-counters-box">
                  <div className="counter-item">
                    <span className="counter-label">{t.payment.totalDue}:</span>
                    <strong className="counter-val total">₹{totalAmount}</strong>
                  </div>
                  <div className="counter-item">
                    <span className="counter-label">{t.payment.cashInserted}:</span>
                    <strong className="counter-val inserted">₹{cashInserted}</strong>
                  </div>
                  <div className="counter-item">
                    <span className="counter-label">{t.payment.cashRemaining}:</span>
                    <strong className="counter-val remaining">₹{remainingCash}</strong>
                  </div>
                </div>

                {changeAmount > 0 && (
                  <div className="change-dispensed-notice">
                    <Coins size={22} />
                    <span>Change Returned: ₹{changeAmount} (Collect below)</span>
                  </div>
                )}
              </div>

              {/* Note Insertion Buttons */}
              <div className="cash-notes-picker">
                <h4 className="picker-title">{t.payment.insertNote}</h4>
                <p className="picker-sub">Tap simulated note to insert into cash slot:</p>

                <div className="notes-buttons-grid">
                  {currencyNotes.map((note) => (
                    <button
                      key={note}
                      type="button"
                      className={`note-btn note-${note}`}
                      onClick={() => handleInsertCash(note)}
                    >
                      <span className="note-currency">₹</span>
                      <span className="note-value">{note}</span>
                      <span className="note-tap">Insert Note ➔</span>
                    </button>
                  ))}
                </div>

                <div className="cash-help-footer">
                  <span className="cash-instruction-note">
                    {t.payment.cashInstructions}
                  </span>
                  {cashInserted > 0 && (
                    <button
                      type="button"
                      className="reset-cash-btn"
                      onClick={() => setCashInserted(0)}
                    >
                      <RefreshCw size={14} /> Eject Cash & Reset
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
