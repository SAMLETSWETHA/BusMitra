import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  RotateCcw, 
  ArrowLeft, 
  X, 
  HelpCircle, 
  Mic, 
  Volume2, 
  Sparkles,
  AlertTriangle
} from 'lucide-react';

export const VoiceFloatingBar = () => {
  const {
    step,
    isListening,
    isSpeaking,
    liveTranscript,
    voiceFeedback,
    speechError,
    toggleListening,
    handleRepeatVoice,
    handleGoBack,
    handleResetJourney,
    setIsHelpOpen,
    t
  } = useApp();

  const isBackDisabled = step === 'LANG_SELECT' || step === 'TICKET_SUCCESS';

  return (
    <div className="voice-floating-bar-wrapper">
      {/* Live Transcript / Feedback Popover Bubble */}
      {(liveTranscript || voiceFeedback || speechError) && (
        <div className={`transcript-bubble ${speechError ? 'error-bubble' : voiceFeedback?.type ? `feedback-${voiceFeedback.type}` : ''}`}>
          {speechError ? (
            <div className="bubble-content error-content">
              <AlertTriangle size={18} />
              <span>{speechError}</span>
            </div>
          ) : liveTranscript ? (
            <div className="bubble-content listening-content">
              <span className="live-rec-dot"></span>
              <span className="bubble-label">Heard:</span>
              <strong className="bubble-text">"{liveTranscript}"</strong>
            </div>
          ) : (
            <div className="bubble-content feedback-content">
              <Sparkles size={16} className="text-blue" />
              <span className="bubble-text">{typeof voiceFeedback === 'object' ? voiceFeedback.message : voiceFeedback}</span>
            </div>
          )}
        </div>
      )}

      {/* Main Kiosk Bottom Control Bar */}
      <nav className="voice-control-bar" aria-label="Kiosk voice and touch controls">
        {/* Left Side: Back & Repeat */}
        <div className="nav-btn-group left-group">
          <button
            type="button"
            className="kiosk-nav-btn back-btn"
            onClick={handleGoBack}
            disabled={isBackDisabled}
            title={t.controls.backVoice}
          >
            <ArrowLeft size={24} />
            <div className="btn-label-col">
              <span className="btn-main-label">{t.controls.back}</span>
              <span className="btn-voice-hint">{t.controls.backVoice}</span>
            </div>
          </button>

          <button
            type="button"
            className="kiosk-nav-btn repeat-btn"
            onClick={handleRepeatVoice}
            title={t.controls.repeatVoice}
          >
            <RotateCcw size={22} className={isSpeaking ? 'spin-slow' : ''} />
            <div className="btn-label-col">
              <span className="btn-main-label">{t.controls.repeat}</span>
              <span className="btn-voice-hint">{t.controls.repeatVoice}</span>
            </div>
          </button>
        </div>

        {/* Center: Hero Voice Assistant Microphone */}
        <div className="mic-center-container">
          <button
            type="button"
            className={`hero-mic-btn ${isListening ? 'active-listening' : isSpeaking ? 'active-speaking' : ''}`}
            onClick={toggleListening}
            aria-label={isListening ? t.controls.stopVoice : t.controls.startVoice}
            title={isListening ? 'Tap to finish listening' : 'Tap to speak your destination or command'}
          >
            <span className="pulse-ring ring-1"></span>
            <span className="pulse-ring ring-2"></span>

            <div className="mic-icon-inner">
              {isListening ? (
                <Mic size={38} className="mic-icon pulse-bounce" />
              ) : isSpeaking ? (
                <Volume2 size={38} className="mic-icon speaker-wave" />
              ) : (
                <Mic size={38} className="mic-icon" />
              )}
            </div>
          </button>

          {/* Sound Wave Bars Visualizer */}
          <div className="soundwave-container" aria-hidden="true">
            <span className={`wave-bar b1 ${isListening || isSpeaking ? 'animate' : ''}`}></span>
            <span className={`wave-bar b2 ${isListening || isSpeaking ? 'animate' : ''}`}></span>
            <span className={`wave-bar b3 ${isListening || isSpeaking ? 'animate' : ''}`}></span>
            <span className={`wave-bar b4 ${isListening || isSpeaking ? 'animate' : ''}`}></span>
            <span className={`wave-bar b5 ${isListening || isSpeaking ? 'animate' : ''}`}></span>
          </div>

          <span className="mic-caption-label">
            {isListening
              ? t.listening
              : isSpeaking
              ? t.speaking
              : t.controls.startVoice}
          </span>
        </div>

        {/* Right Side: Cancel & Voice Help */}
        <div className="nav-btn-group right-group">
          <button
            type="button"
            className="kiosk-nav-btn cancel-btn"
            onClick={handleResetJourney}
            title={t.controls.cancelVoice}
          >
            <X size={24} />
            <div className="btn-label-col">
              <span className="btn-main-label">{t.controls.cancel}</span>
              <span className="btn-voice-hint">{t.controls.cancelVoice}</span>
            </div>
          </button>

          <button
            type="button"
            className="kiosk-nav-btn help-nav-btn"
            onClick={() => setIsHelpOpen(true)}
            title={t.controls.helpVoice}
          >
            <HelpCircle size={24} />
            <div className="btn-label-col">
              <span className="btn-main-label">{t.controls.help}</span>
              <span className="btn-voice-hint">{t.controls.helpVoice}</span>
            </div>
          </button>
        </div>
      </nav>
    </div>
  );
};
