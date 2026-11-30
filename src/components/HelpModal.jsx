import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  HelpCircle, 
  Mic, 
  Volume2, 
  Sparkles, 
  RotateCcw, 
  ArrowLeft, 
  XCircle,
  CreditCard,
  MapPin,
  Ticket
} from 'lucide-react';

export const HelpModal = () => {
  const {
    isHelpOpen,
    setIsHelpOpen,
    speak,
    t
  } = useApp();

  if (!isHelpOpen) return null;

  const handleReadAloud = () => {
    speak(t.prompts.helpInfo);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="help-title">
      <div className="help-modal-panel animate-scaleUp">
        {/* Header */}
        <div className="help-modal-header">
          <div className="title-row">
            <HelpCircle size={28} className="help-icon" />
            <h2 id="help-title" className="help-title">{t.helpModal.title}</h2>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="btn-read-aloud"
              onClick={handleReadAloud}
              title="Listen to help instructions"
            >
              <Volume2 size={20} />
              <span>Read Aloud</span>
            </button>

            <button
              type="button"
              className="btn-close-modal"
              onClick={() => setIsHelpOpen(false)}
              aria-label={t.helpModal.close}
            >
              <X size={26} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="help-modal-body">
          <p className="help-lead">{t.helpModal.intro}</p>

          {/* Core Voice Navigation Commands */}
          <section className="help-section">
            <h3 className="section-title">
              <Sparkles size={18} />
              <span>{t.helpModal.commandsHeader}</span>
            </h3>

            <div className="commands-grid">
              {t.helpModal.commands.map((cmd, idx) => (
                <div key={idx} className="command-card">
                  <div className="command-cmd-pill">
                    <Mic size={16} />
                    <strong>{cmd.cmd}</strong>
                  </div>
                  <p className="command-desc">{cmd.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* How to Speak Destination */}
          <section className="help-section">
            <h3 className="section-title">
              <MapPin size={18} />
              <span>{t.helpModal.destinationTips}</span>
            </h3>
            <div className="example-box">
              <p>{t.helpModal.destinationExamples}</p>
            </div>
          </section>

          {/* How to Select Tickets */}
          <section className="help-section">
            <h3 className="section-title">
              <Ticket size={18} />
              <span>{t.helpModal.ticketTips}</span>
            </h3>
            <div className="example-box">
              <p>{t.helpModal.ticketExamples}</p>
            </div>
          </section>

          {/* How to Select Payment */}
          <section className="help-section">
            <h3 className="section-title">
              <CreditCard size={18} />
              <span>{t.helpModal.paymentTips}</span>
            </h3>
            <div className="example-box">
              <p>{t.helpModal.paymentExamples}</p>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="help-modal-footer">
          <button
            type="button"
            className="btn-finish-help"
            onClick={() => setIsHelpOpen(false)}
          >
            <span>{t.helpModal.close}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
