import React from 'react';
import { useApp } from '../context/AppContext';
import { Check, X, MapPin, Navigation, Volume2, Mic, AlertCircle } from 'lucide-react';

export const DestinationConfirmStep = () => {
  const {
    pendingDestination,
    handleConfirmDestination,
    toggleListening,
    isListening,
    speak,
    lang,
    t
  } = useApp();

  if (!pendingDestination) return null;

  const destName = pendingDestination.name[lang] || pendingDestination.name.en;
  const subName = lang === 'en' ? pendingDestination.name.te : pendingDestination.name.en;

  const handleHearAgain = () => {
    const prompt = t.prompts.confirmDestination.replace('{dest}', destName);
    speak(prompt);
  };

  const handleSimulateNoise = () => {
    speak(t.prompts.noisyEnvironment);
  };

  return (
    <div className="destination-confirm-container">
      {/* Confirmation Hero Card */}
      <div className="confirm-hero-card">
        <div className="confirm-badge">
          <MapPin size={22} />
          <span>Confirm Destination • గమ్యస్థానం ధృవీకరణ</span>
        </div>

        <span className="confirm-sub-prompt">{t.destinationStep.confirmQuestion}:</span>
        <h2 className="confirm-destination-name">{destName}</h2>
        <p className="confirm-destination-sub">{subName}</p>

        <div className="confirm-meta-strip">
          <span><Navigation size={16} /> ~{pendingDestination.distanceKm} km from Ameerpet</span>
          <span>⏱ ~{pendingDestination.estimatedMins} mins estimated transit</span>
        </div>

        {/* Machine Spoken Question Banner */}
        <div className="machine-query-strip">
          <Volume2 size={24} className="query-speaker-icon" />
          <p className="query-text">
            "{t.prompts.confirmDestination.replace('{dest}', destName)}"
          </p>
          <button
            type="button"
            className="replay-speech-btn"
            onClick={handleHearAgain}
            title="Hear question again"
          >
            Replay
          </button>
        </div>

        {/* Big Dual Decision Buttons for Elderly / Commuters */}
        <div className="confirm-actions-row">
          <button
            type="button"
            className="confirm-btn confirm-yes"
            onClick={() => handleConfirmDestination(true)}
          >
            <div className="btn-icon-bubble">
              <Check size={36} />
            </div>
            <div className="btn-label-group">
              <span className="main-decision">{t.destinationStep.yesBtn}</span>
              <span className="voice-callout">
                {lang === 'te' ? 'వాయిస్ ద్వారా "అవును" అనండి' : lang === 'hi' ? 'वाइस से "हाँ" बोलें' : 'Or say "Yes" / "Correct"'}
              </span>
            </div>
          </button>

          <button
            type="button"
            className="confirm-btn confirm-no"
            onClick={() => handleConfirmDestination(false)}
          >
            <div className="btn-icon-bubble">
              <X size={36} />
            </div>
            <div className="btn-label-group">
              <span className="main-decision">{t.destinationStep.noBtn}</span>
              <span className="voice-callout">
                {lang === 'te' ? 'లేదా "కాదు" అని చెప్పండి' : lang === 'hi' ? 'या "नहीं" बोलें' : 'Or say "No" / "Change"'}
              </span>
            </div>
          </button>
        </div>

        {/* Microphone prompt */}
        <div className="confirm-mic-prompt-bar">
          <button
            type="button"
            className={`confirm-mic-pill ${isListening ? 'listening' : ''}`}
            onClick={toggleListening}
          >
            <Mic size={20} />
            <span>{isListening ? t.listening : 'Speak "Yes" to confirm or "No" to change'}</span>
          </button>
        </div>

        {/* Noise Simulation Helper (to test requirement 3: Background Noise handling) */}
        <div className="noise-simulation-test-box">
          <button
            type="button"
            className="noise-test-btn"
            onClick={handleSimulateNoise}
            title="Test how assistant handles noisy street audio"
          >
            <AlertCircle size={16} />
            <span>Test Background Noise Handler ("Speak louder & clearer")</span>
          </button>
        </div>
      </div>
    </div>
  );
};
