import React from 'react';
import { useApp } from '../context/AppContext';
import { Languages, Volume2, Sparkles, Mic, ArrowRight } from 'lucide-react';

export const LanguageSelectionStep = () => {
  const { handleSelectLanguage, toggleListening, isListening, speak, t } = useApp();

  const languageOptions = [
    {
      code: 'te',
      nativeTitle: 'తెలుగు',
      subTitle: 'Telugu (తెలంగాణ మాండలికం)',
      greeting: 'నమస్కారం! మీ గమ్యస్థానం చెప్పండి.',
      colorClass: 'lang-card-te'
    },
    {
      code: 'hi',
      nativeTitle: 'हिन्दी',
      subTitle: 'Hindi (हिंदी बोलचाल)',
      greeting: 'नमस्ते! अपनी मंज़िल का नाम बोलिए।',
      colorClass: 'lang-card-hi'
    },
    {
      code: 'en',
      nativeTitle: 'English',
      subTitle: 'Indian English (Simple)',
      greeting: 'Hello! Please speak your destination.',
      colorClass: 'lang-card-en'
    }
  ];

  const handlePreviewVoice = (opt, e) => {
    e.stopPropagation();
    speak(opt.greeting);
  };

  return (
    <div className="language-step-container">
      {/* Welcome Banner */}
      <div className="language-hero-header">
        <div className="hero-kiosk-tag">
          <Sparkles size={20} />
          <span>Multilingual Transit Kiosk • బహుభాషా ప్రయాణ కియోస్క్</span>
        </div>
        <h2 className="lang-step-title">{t.langStep.heading}</h2>
        <p className="lang-step-subtitle">{t.langStep.subheading}</p>

        {/* Large Voice Action Button */}
        <div className="lang-voice-trigger">
          <button
            type="button"
            className={`voice-listen-action-btn ${isListening ? 'listening' : ''}`}
            onClick={toggleListening}
          >
            <Mic size={32} />
            <div className="voice-text-col">
              <span className="voice-main-hint">
                {isListening ? 'Listening... Speak "Telugu", "Hindi" or "English"' : 'Tap here and speak: "Telugu", "Hindi", or "English"'}
              </span>
              <span className="voice-sub-hint">
                (లేదా "తెలుగు", "హిందీ" అని మాట్లాడండి)
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* 3 Giant Language Touch Cards for Elderly / First-Time Commuters */}
      <div className="language-cards-grid">
        {languageOptions.map((opt) => (
          <div
            key={opt.code}
            className={`language-card ${opt.colorClass}`}
            onClick={() => handleSelectLanguage(opt.code)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleSelectLanguage(opt.code)}
          >
            <div className="lang-card-top">
              <span className="lang-badge">Select</span>
              <button
                type="button"
                className="lang-preview-btn"
                onClick={(e) => handlePreviewVoice(opt, e)}
                title="Preview Voice Greeting"
              >
                <Volume2 size={20} />
                <span>Hear Voice</span>
              </button>
            </div>

            <div className="lang-card-center">
              <h3 className="native-lang-name">{opt.nativeTitle}</h3>
              <p className="sub-lang-name">{opt.subTitle}</p>
              <span className="greeting-preview">"{opt.greeting}"</span>
            </div>

            <div className="lang-card-bottom">
              <span className="choose-label">Start in {opt.nativeTitle}</span>
              <ArrowRight size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="elderly-friendly-banner">
        <span className="elderly-icon">👴👵</span>
        <div className="elderly-text">
          <strong>Designed for All Passengers:</strong>
          <span> No typing needed. Just speak naturally, or touch the large screen buttons anytime.</span>
        </div>
      </div>
    </div>
  );
};
