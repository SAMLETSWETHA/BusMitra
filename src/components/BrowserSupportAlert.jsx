import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MicOff, X, AlertCircle } from 'lucide-react';

export const BrowserSupportAlert = () => {
  const { speechSupported, speechError, t } = useApp();
  const [isDismissed, setIsDismissed] = useState(false);

  // If dismissed or everything is fine, don't show
  if (isDismissed || (speechSupported && !speechError)) {
    return null;
  }

  return (
    <aside className="speech-support-alert" role="alert" aria-live="polite">
      <div className="alert-content">
        <div className="alert-icon-wrap">
          <MicOff size={22} />
        </div>
        <div className="alert-text-group">
          <strong className="alert-title">
            {!speechSupported ? 'Touchscreen Mode Active' : 'Microphone Notice'}
          </strong>
          <p className="alert-body">
            {speechError || t.speechNotSupported}
          </p>
          <span className="alert-hint">
            Tip: All bus search, ticket quantity, and payment features are 100% functional via touch!
          </span>
        </div>
      </div>

      <button
        type="button"
        className="alert-close-btn"
        onClick={() => setIsDismissed(true)}
        aria-label="Dismiss alert"
      >
        <X size={20} />
      </button>
    </aside>
  );
};
