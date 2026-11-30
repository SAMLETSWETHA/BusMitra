import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bus, 
  MapPin, 
  Clock, 
  Volume2, 
  VolumeX, 
  HelpCircle, 
  Mic, 
  MicOff, 
  Sparkles,
  Type
} from 'lucide-react';

export const Header = () => {
  const {
    kioskConfig,
    lang,
    setLang,
    fontSize,
    setFontSize,
    isAudioMuted,
    setIsAudioMuted,
    isSpeaking,
    isListening,
    setIsHelpOpen,
    t
  } = useApp();

  // Current live clock for kiosk
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const stopName = kioskConfig.name[lang] || kioskConfig.name.en;

  const cycleFontSize = () => {
    if (fontSize === 'normal') setFontSize('large');
    else if (fontSize === 'large') setFontSize('xlarge');
    else setFontSize('normal');
  };

  return (
    <header className="header-kiosk">
      {/* Top Banner: Stop Identification & Terminal Info */}
      <div className="header-top">
        <div className="kiosk-brand">
          <div className="brand-icon-wrapper">
            <Bus className="brand-icon" size={32} />
          </div>
          <div>
            <div className="brand-title-row">
              <h1 className="brand-title">{t.appTitle}</h1>
              <span className="brand-badge">TGSRTC Smart Kiosk</span>
            </div>
            <p className="brand-subtitle">{t.appSubtitle}</p>
          </div>
        </div>

        {/* Current Predefined Bus Stop Identification Badge */}
        <div className="pickup-location-card" title="Automatically Configured Kiosk Location">
          <div className="pickup-icon-bubble">
            <MapPin size={22} className="pickup-pin" />
          </div>
          <div className="pickup-details">
            <span className="pickup-label">{t.currentStopPrefix}</span>
            <strong className="pickup-name">{stopName}</strong>
            <span className="pickup-kiosk-id">{t.kioskIdPrefix}: {kioskConfig.kioskId} • {kioskConfig.zone}</span>
          </div>
        </div>

        {/* Real-time Clock & System Controls */}
        <div className="header-controls">
          <div className="kiosk-clock">
            <Clock size={18} className="clock-icon" />
            <div className="clock-display">
              <span className="clock-time">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              <span className="clock-date">
                {currentTime.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' })}
              </span>
            </div>
          </div>

          {/* Language Selector Buttons */}
          <div className="lang-switcher" role="group" aria-label="Language Selector">
            <button
              type="button"
              className={`lang-btn ${lang === 'te' ? 'active' : ''}`}
              onClick={() => setLang('te')}
              aria-pressed={lang === 'te'}
            >
              <span className="lang-code">తెలుగు</span>
              <span className="lang-sub">Telugu</span>
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'hi' ? 'active' : ''}`}
              onClick={() => setLang('hi')}
              aria-pressed={lang === 'hi'}
            >
              <span className="lang-code">हिन्दी</span>
              <span className="lang-sub">Hindi</span>
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
            >
              <span className="lang-code">English</span>
              <span className="lang-sub">EN</span>
            </button>
          </div>

          {/* Accessibility & Audio Controls */}
          <div className="utility-buttons">
            <button
              type="button"
              className="util-btn"
              onClick={cycleFontSize}
              title={`Text Size: ${fontSize.toUpperCase()} (Click to toggle)`}
            >
              <Type size={18} />
              <span className="util-btn-text">
                {fontSize === 'normal' ? 'A' : fontSize === 'large' ? 'A+' : 'A++'}
              </span>
            </button>

            <button
              type="button"
              className={`util-btn ${isAudioMuted ? 'muted' : ''}`}
              onClick={() => setIsAudioMuted(!isAudioMuted)}
              title={isAudioMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isAudioMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>

            <button
              type="button"
              className="util-btn help-btn"
              onClick={() => setIsHelpOpen(true)}
              title="Voice & Touch Help Guide"
            >
              <HelpCircle size={20} />
              <span className="util-btn-text">{t.controls.help}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Voice Status Indicator Banner */}
      <div className={`voice-status-strip ${isListening ? 'listening' : isSpeaking ? 'speaking' : 'ready'}`}>
        <div className="voice-status-left">
          {isListening ? (
            <div className="status-indicator-dot pulse-listen">
              <Mic size={16} />
              <span>{t.listening}</span>
            </div>
          ) : isSpeaking ? (
            <div className="status-indicator-dot pulse-speak">
              <Volume2 size={16} />
              <span>{t.speaking}</span>
            </div>
          ) : (
            <div className="status-indicator-dot ready">
              <Sparkles size={16} />
              <span>{t.readyToListen}</span>
            </div>
          )}
          <span className="voice-tip-text">{t.voiceCommandsTip}</span>
        </div>

        <div className="voice-status-right">
          <span className="kiosk-status-badge">⚡ Kiosk Online</span>
        </div>
      </div>
    </header>
  );
};
