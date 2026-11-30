import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Mic, 
  MapPin, 
  Search, 
  Sparkles, 
  Clock, 
  Navigation, 
  Flame, 
  Building2, 
  Train, 
  Plane, 
  Landmark,
  ArrowRight,
  Volume2
} from 'lucide-react';

export const WelcomeStep = () => {
  const {
    kioskConfig,
    stops,
    lang,
    setPendingDestination,
    setStep,
    toggleListening,
    isListening,
    speak,
    t
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const stopName = kioskConfig.name[lang] || kioskConfig.name.en;

  const filteredStops = stops.filter((stop) => {
    const enName = (stop.name.en || '').toLowerCase();
    const teName = (stop.name.te || '').toLowerCase();
    const hiName = (stop.name.hi || '').toLowerCase();
    const query = searchTerm.toLowerCase().trim();

    const matchesSearch = !query || 
      enName.includes(query) || 
      teName.includes(query) || 
      hiName.includes(query) || 
      (stop.voiceKeywords && stop.voiceKeywords.some(kw => kw.toLowerCase().includes(query)));

    if (!matchesSearch) return false;

    if (selectedCategory === 'POPULAR') return stop.popular;
    if (selectedCategory === 'RAIL') return stop.category.includes('Rail') || stop.category.includes('Metro');
    if (selectedCategory === 'IT') return stop.category.includes('IT');
    if (selectedCategory === 'AIR') return stop.category.includes('Airport');
    if (selectedCategory === 'HERITAGE') return stop.category.includes('Heritage');

    return true;
  });

  const handleSelectDestination = (stop) => {
    setPendingDestination(stop);
    setStep('DESTINATION_CONFIRM');
  };

  const handleHearPickup = () => {
    speak(t.prompts.pickupLocation);
  };

  return (
    <div className="welcome-step-container">
      {/* Registered Bus Stop Identification Card */}
      <div className="current-location-banner ameerpet-banner">
        <div className="location-banner-icon">
          <MapPin size={28} />
        </div>
        <div className="location-banner-text">
          <span className="banner-small">{t.currentStopPrefix}:</span>
          <strong className="banner-title">{stopName}</strong>
          <span className="banner-sub">
            Terminal Kiosk {kioskConfig.kioskId} • Automatically Configured
          </span>
        </div>
        <button
          type="button"
          className="audio-replay-tag-btn"
          onClick={handleHearPickup}
          title="Hear announcement again"
        >
          <Volume2 size={18} />
          <span>Listen</span>
        </button>
      </div>

      {/* Voice Prompt Hero Box */}
      <section className="hero-voice-card">
        <div className="hero-voice-badge">
          <Sparkles size={20} className="sparkle-icon" />
          <span>Voice-First Transit Assistant • వాయిస్ అసిస్టెంట్</span>
        </div>

        <h2 className="hero-heading">{t.destinationStep.heading}</h2>
        <p className="hero-subheading">{t.destinationStep.subheading}</p>

        {/* Large Prominent Voice Action Button */}
        <div className="voice-action-box">
          <button
            type="button"
            className={`voice-prompt-big-btn ${isListening ? 'listening-state' : ''}`}
            onClick={toggleListening}
          >
            <div className="mic-circle">
              <Mic size={38} className={isListening ? 'animate-pulse' : ''} />
            </div>
            <div className="prompt-text-group">
              <span className="prompt-main">
                {isListening ? t.listening : 'Tap to Speak your Destination'}
              </span>
              <span className="prompt-secondary">
                {lang === 'te' 
                  ? 'చెప్పండి: "సికింద్రాబాద్ వెళ్ళాలి" లేదా "హైటెక్ సిటీ"' 
                  : lang === 'hi' 
                  ? 'बोलें: "सिकंदराबाद जाना है" या "हाईटेक सिटी"' 
                  : 'Say: "I want to go to Secunderabad" or "Gachibowli"'}
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Filter and Search Bar for Accessibility */}
      <section className="destinations-section">
        <div className="destinations-toolbar">
          <div className="category-chips" role="tablist">
            <button
              type="button"
              className={`cat-chip ${selectedCategory === 'ALL' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('ALL')}
            >
              All Destinations ({stops.length})
            </button>
            <button
              type="button"
              className={`cat-chip ${selectedCategory === 'POPULAR' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('POPULAR')}
            >
              <Flame size={16} />
              Secunderabad & Popular
            </button>
            <button
              type="button"
              className={`cat-chip ${selectedCategory === 'RAIL' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('RAIL')}
            >
              <Train size={16} />
              Rail & Station
            </button>
            <button
              type="button"
              className={`cat-chip ${selectedCategory === 'IT' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('IT')}
            >
              <Building2 size={16} />
              IT Corridor
            </button>
            <button
              type="button"
              className={`cat-chip ${selectedCategory === 'AIR' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('AIR')}
            >
              <Plane size={16} />
              Airport
            </button>
            <button
              type="button"
              className={`cat-chip ${selectedCategory === 'HERITAGE' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('HERITAGE')}
            >
              <Landmark size={16} />
              Old City
            </button>
          </div>

          <div className="search-input-wrapper">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              className="kiosk-search-input"
              placeholder={t.destinationStep.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search destination"
            />
            {searchTerm && (
              <button 
                type="button" 
                className="clear-search-btn"
                onClick={() => setSearchTerm('')}
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Destination Cards Grid */}
        <div className="destinations-grid">
          {filteredStops.length > 0 ? (
            filteredStops.map((stop) => {
              const displayName = stop.name[lang] || stop.name.en;
              const subName = lang === 'en' ? stop.name.te : stop.name.en;

              return (
                <button
                  key={stop.id}
                  type="button"
                  className={`destination-card ${stop.id === 'STOP_SEC_01' ? 'highlight-featured' : ''} ${stop.popular ? 'popular-card' : ''}`}
                  onClick={() => handleSelectDestination(stop)}
                >
                  <div className="card-top-row">
                    <span className="stop-category-tag">{stop.category}</span>
                    {stop.popular && (
                      <span className="popular-badge">
                        <Flame size={14} /> Popular Choice
                      </span>
                    )}
                  </div>

                  <h3 className="dest-name">{displayName}</h3>
                  <p className="dest-subname">{subName}</p>

                  <div className="dest-meta-row">
                    <span className="dest-meta-item">
                      <Navigation size={14} />
                      {stop.distanceKm} km from Ameerpet
                    </span>
                    <span className="dest-meta-item">
                      <Clock size={14} />
                      ~{stop.estimatedMins} mins
                    </span>
                  </div>

                  <div className="dest-voice-hint">
                    <Mic size={14} />
                    <span>Say: "{stop.voiceKeywords?.[0] || displayName}"</span>
                  </div>

                  <div className="dest-card-action">
                    <span>Select & Confirm</span>
                    <ArrowRight size={18} />
                  </div>
                </button>
              );
            })
          ) : (
            <div className="no-stops-found">
              <p>No destination matching "{searchTerm}".</p>
              <button 
                type="button" 
                className="kiosk-btn secondary"
                onClick={() => { setSearchTerm(''); setSelectedCategory('ALL'); }}
              >
                View All Destinations
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
