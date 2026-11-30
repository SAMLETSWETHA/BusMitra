import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bus, 
  Clock, 
  MapPin, 
  Navigation, 
  Users, 
  CheckCircle, 
  Volume2, 
  Radio, 
  ShieldCheck, 
  ArrowRight,
  WifiOff,
  Wifi,
  Ticket
} from 'lucide-react';

export const RouteSelectionStep = () => {
  const {
    routes,
    selectedDestination,
    setSelectedRoute,
    setStep,
    lang,
    speak,
    isNetworkOffline,
    setIsNetworkOffline,
    t
  } = useApp();

  let matchingRoutes = routes.filter(
    (r) => r.destinationStopId === selectedDestination?.id
  );

  if (matchingRoutes.length === 0) {
    matchingRoutes = routes.slice(0, 3);
  }

  const [arrivalTimes, setArrivalTimes] = useState(() => {
    const times = {};
    routes.forEach((r) => {
      times[r.id] = r.simulatedMinutes;
    });
    return times;
  });

  useEffect(() => {
    if (isNetworkOffline) return; // Freeze live countdown updates if offline
    const interval = setInterval(() => {
      setArrivalTimes((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((id) => {
          if (next[id] > 1) {
            next[id] = Math.max(1, next[id] - 0.1);
          }
        });
        return next;
      });
    }, 15000);
    return () => clearInterval(interval);
  }, [isNetworkOffline]);

  const handleSelectRoute = (route) => {
    setSelectedRoute(route);
    setStep('TICKET_QUANTITY');
  };

  const destinationName = selectedDestination?.name[lang] || selectedDestination?.name?.en;

  // Speak other bus timings
  const handleHearOtherBuses = () => {
    const listText = matchingRoutes.slice(1).map(r => `Bus ${r.routeNumber} arriving in ${r.simulatedMinutes} minutes`).join(', ');
    const fullText = t.prompts.otherBuses
      .replace('{dest}', destinationName)
      .replace('{list}', listText);
    speak(fullText);
  };

  const handleAnnounceFirstBus = () => {
    const nextRoute = matchingRoutes[0];
    const prompt = t.prompts.busDiscovery
      .replace('{count}', matchingRoutes.length)
      .replace('{dest}', destinationName)
      .replace('{route}', nextRoute.routeNumber)
      .replace('{mins}', Math.round(arrivalTimes[nextRoute.id] || nextRoute.simulatedMinutes));
    speak(prompt);
  };

  const handleToggleNetwork = () => {
    const nextVal = !isNetworkOffline;
    setIsNetworkOffline(nextVal);
    if (nextVal) {
      speak(t.prompts.networkErrorNotice);
    } else {
      speak(lang === 'te' ? 'నెట్‌వర్క్ పునరుద్ధరించబడింది. లైవ్ ట్రాకింగ్ యాక్టివ్ అయింది.' : lang === 'hi' ? 'नेटवर्क बहाल हो गया है। लाइव ट्रैकिंग चालू है।' : 'Network restored. Live tracking is active.');
    }
  };

  return (
    <div className="routes-step-container">
      {/* Destination & Pickup Context Strip */}
      <div className="destination-header-strip">
        <div className="dest-strip-left">
          <span className="dest-strip-label">{t.routes.heading}</span>
          <h2 className="dest-strip-title">{destinationName}</h2>
          <span className="dest-strip-sub">
            <Navigation size={16} /> Pickup: Ameerpet Bus Stop • ~{selectedDestination?.distanceKm} km
          </span>
        </div>

        {/* Live Tracking / Network Failure Toggle Button */}
        <div className="dest-strip-right">
          <button
            type="button"
            className={`network-toggle-pill ${isNetworkOffline ? 'offline' : 'online'}`}
            onClick={handleToggleNetwork}
            title="Click to simulate network outage / recovery"
          >
            {isNetworkOffline ? (
              <>
                <WifiOff size={16} />
                <span>{t.routes.networkErrorBadge}</span>
              </>
            ) : (
              <>
                <Radio size={16} className="animate-pulse" />
                <span>{t.routes.simulatedNotice}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Network Failure Warning Banner when offline */}
      {isNetworkOffline && (
        <div className="network-offline-alert-box">
          <WifiOff size={24} className="offline-icon" />
          <div className="offline-text">
            <strong>{t.routes.networkErrorBadge}</strong>
            <p>{t.prompts.networkErrorNotice}</p>
          </div>
        </div>
      )}

      {/* Conversational Assistant Announcement Box */}
      <div className="discovery-conversational-box">
        <div className="discovery-convo-header">
          <Volume2 size={24} className="speaker-pulse" />
          <div className="convo-text-col">
            <span className="convo-label">BusMitra Audio Announcement:</span>
            <p className="convo-quote">
              "{t.prompts.busDiscovery
                .replace('{count}', matchingRoutes.length)
                .replace('{dest}', destinationName)
                .replace('{route}', matchingRoutes[0]?.routeNumber || '10H')
                .replace('{mins}', matchingRoutes[0]?.simulatedMinutes || '4')}"
            </p>
          </div>
        </div>

        <div className="discovery-actions-row">
          <button
            type="button"
            className="kiosk-btn primary fast-book-btn"
            onClick={() => handleSelectRoute(matchingRoutes[0])}
          >
            <Ticket size={22} />
            <span>Book Next Bus ({matchingRoutes[0]?.routeNumber} in ~{matchingRoutes[0]?.simulatedMinutes} mins)</span>
          </button>

          <button
            type="button"
            className="convo-action-btn"
            onClick={handleHearOtherBuses}
          >
            <Volume2 size={18} />
            <span>{t.routes.readOtherBuses}</span>
          </button>

          <button
            type="button"
            className="convo-action-btn"
            onClick={handleAnnounceFirstBus}
          >
            <Clock size={18} />
            <span>Replay Announcement</span>
          </button>
        </div>
      </div>

      <p className="routes-guide-text">{t.routes.subheading}</p>

      {/* Routes List */}
      <div className="routes-list">
        {matchingRoutes.map((route, idx) => {
          const displayArrival = Math.max(1, Math.round(arrivalTimes[route.id] || route.simulatedMinutes));
          const routeTitle = route.name[lang] || route.name.en;
          const isNextBus = idx === 0;

          return (
            <div
              key={route.id}
              className={`route-card ${isNextBus ? 'next-bus-highlight' : ''}`}
              onClick={() => handleSelectRoute(route)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && handleSelectRoute(route)}
            >
              {/* Left Column: Route Badge */}
              <div className="route-badge-col">
                {isNextBus && (
                  <span className="next-approaching-tag">
                    ⚡ Next Approaching Bus
                  </span>
                )}
                <div className={`bus-number-badge ${route.busTypeCategory}`}>
                  <Bus size={28} />
                  <span className="route-num-text">{route.routeNumber}</span>
                </div>
                <span className="bus-category-label">{route.busType}</span>
                <span className="bay-badge">Ameerpet Platform {route.platform}</span>
              </div>

              {/* Middle Column: Details & Via Stops */}
              <div className="route-details-col">
                <div className="route-title-row">
                  <h3 className="route-title">{routeTitle}</h3>
                </div>

                <div className="via-stops-row">
                  <span className="via-tag">{t.routes.via}:</span>
                  <span className="via-list-text">{route.viaStops.join(' ➔ ')}</span>
                </div>

                <div className="features-tags-row">
                  {route.features.map((feat, fIdx) => (
                    <span key={fIdx} className="feat-chip">
                      <ShieldCheck size={12} /> {feat}
                    </span>
                  ))}
                  <span className="freq-chip">🕒 {route.frequency}</span>
                </div>

                {/* GPS / Timetable Indicator */}
                <div className={`simulated-gps-box ${isNetworkOffline ? 'offline-box' : ''}`}>
                  <div className={`gps-dot ${isNetworkOffline ? 'red-dot' : ''}`}></div>
                  <div className="gps-info">
                    {isNetworkOffline ? (
                      <strong>Scheduled Timetable: Bus departs platform at scheduled interval</strong>
                    ) : (
                      <>
                        <strong>Simulated GPS:</strong> {route.simulatedGps.currentLandmark} ({route.simulatedGps.distanceKm} km away, {route.simulatedGps.speedKmh} km/h)
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Arrival & Fare */}
              <div className="route-action-col">
                <div className="arrival-countdown-box">
                  <Clock size={22} className="arrival-clock" />
                  <div className="arrival-text-group">
                    <span className="arrival-sub">
                      {isNetworkOffline ? 'Scheduled in' : t.routes.arrivingIn}
                    </span>
                    <strong className="arrival-time">
                      {displayArrival} {t.routes.minutes}
                    </strong>
                  </div>
                </div>

                <div className="fare-badge-box">
                  <span className="fare-sub">{t.routes.farePerTicket}</span>
                  <span className="fare-amount">₹{route.baseFare}</span>
                </div>

                <div className="crowd-level-box">
                  <span className="crowd-label">{t.routes.crowd}:</span>
                  <span className={`crowd-status ${route.crowdLevel.toLowerCase()}`}>
                    <Users size={14} /> {route.crowdLevel}
                  </span>
                </div>

                <button
                  type="button"
                  className="kiosk-btn primary select-route-btn"
                  onClick={() => handleSelectRoute(route)}
                >
                  <span>Select Route</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
