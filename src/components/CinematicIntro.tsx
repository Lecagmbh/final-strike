// ============================================
// FINAL STRIKE - CINEMATIC INTRO
// Shows EVERY time the page loads (before login)
// Video already has text + sound baked in
// ============================================

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../i18n';

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const { t, language, setLanguage, languages, languageNames, languageFlags } = useTranslation();
  const [showSkip, setShowSkip] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  // Show skip after 2 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowSkip(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  // Video controls
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  const handleVideoEnd = () => {
    setVideoEnded(true);
  };

  const handleSkip = useCallback(() => {
    setIsEnding(true);
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setTimeout(onComplete, 800);
  }, [onComplete]);

  const handleEnter = () => {
    handleSkip();
  };

  // Keyboard handler
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        if (videoEnded) {
          handleSkip();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [videoEnded, handleSkip]);

  return (
    <motion.div
      className="cinematic-intro"
      initial={{ opacity: 1 }}
      animate={{ opacity: isEnding ? 0 : 1 }}
      transition={{ duration: 1 }}
    >
      <style>{styles}</style>

      {/* Main Video (with text + sound already baked in) */}
      <video
        ref={videoRef}
        className="intro-video"
        autoPlay
        playsInline
        onEnded={handleVideoEnd}
      >
        <source src="/videos/intro-cinematic.mp4" type="video/mp4" />
      </video>

      {/* Fallback background */}
      <div className="fallback-bg" />

      {/* Vignette overlay */}
      <div className="vignette" />

      {/* Enter button - shows when video ends */}
      <AnimatePresence>
        {videoEnded && (
          <motion.div
            className="enter-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.button
              className="enter-btn"
              onClick={handleEnter}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <span className="btn-glow" />
              {t('intro', 'pressEnter')}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controls */}
      <div className="controls">
        <AnimatePresence>
          {showSkip && !videoEnded && (
            <motion.button
              className="ctrl-btn skip-btn"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              onClick={handleSkip}
            >
              {t('intro', 'skip')} →
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Language Selector */}
      <div className="lang-selector">
        <button className="lang-trigger" onClick={() => setShowLangMenu(!showLangMenu)}>
          <span className="flag">{languageFlags[language]}</span>
          <span className="code">{language.toUpperCase()}</span>
          <svg className={`chevron ${showLangMenu ? 'open' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>

        <AnimatePresence>
          {showLangMenu && (
            <motion.div
              className="lang-menu"
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
            >
              {languages.map((lang) => (
                <button
                  key={lang}
                  className={`lang-item ${language === lang ? 'active' : ''}`}
                  onClick={() => {
                    setLanguage(lang);
                    setShowLangMenu(false);
                  }}
                >
                  <span className="flag">{languageFlags[lang]}</span>
                  <span className="name">{languageNames[lang]}</span>
                  {language === lang && (
                    <svg className="check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&display=swap');

  .cinematic-intro {
    position: fixed;
    inset: 0;
    background: #000;
    z-index: 10000;
    overflow: hidden;
    font-family: 'Rajdhani', sans-serif;
    color: #fff;
  }

  .intro-video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .fallback-bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #0a0a0a 0%, #1a0a0a 50%, #0a0a1a 100%);
    z-index: -1;
  }

  .vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%);
    pointer-events: none;
  }

  .enter-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0,0,0,0.3);
    z-index: 20;
  }

  .enter-btn {
    position: relative;
    padding: 20px 70px;
    font-family: 'Orbitron', monospace;
    font-size: 18px;
    font-weight: 600;
    letter-spacing: 6px;
    color: #000;
    background: linear-gradient(180deg, #22c55e 0%, #15803d 100%);
    border: none;
    border-radius: 8px;
    cursor: pointer;
    overflow: hidden;
    text-transform: uppercase;
    box-shadow: 0 0 60px rgba(34,197,94,0.4);
  }

  .enter-btn .btn-glow {
    position: absolute;
    inset: -2px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
    animation: btnGlow 2s linear infinite;
  }

  @keyframes btnGlow {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }

  .controls {
    position: absolute;
    top: 30px;
    right: 30px;
    display: flex;
    gap: 12px;
    z-index: 30;
  }

  .ctrl-btn {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px 20px;
    background: rgba(0,0,0,0.7);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 8px;
    color: rgba(255,255,255,0.8);
    font-family: 'Rajdhani', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    backdrop-filter: blur(10px);
  }

  .ctrl-btn:hover {
    background: rgba(255,255,255,0.1);
    border-color: rgba(255,255,255,0.3);
    color: #fff;
  }

  .lang-selector {
    position: absolute;
    top: 30px;
    left: 30px;
    z-index: 30;
  }

  .lang-trigger {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 18px;
    background: rgba(0,0,0,0.7);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 8px;
    color: rgba(255,255,255,0.8);
    font-family: 'Rajdhani', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    backdrop-filter: blur(10px);
  }

  .lang-trigger:hover {
    background: rgba(255,255,255,0.1);
  }

  .lang-trigger .flag { font-size: 20px; }
  .lang-trigger .code { letter-spacing: 1px; }
  
  .lang-trigger .chevron {
    width: 16px;
    height: 16px;
    opacity: 0.6;
    transition: transform 0.2s;
  }

  .lang-trigger .chevron.open {
    transform: rotate(180deg);
  }

  .lang-menu {
    position: absolute;
    top: 100%;
    left: 0;
    margin-top: 8px;
    background: rgba(10,15,10,0.98);
    border: 1px solid rgba(34,197,94,0.3);
    border-radius: 10px;
    overflow: hidden;
    min-width: 180px;
    backdrop-filter: blur(20px);
    box-shadow: 0 20px 60px rgba(0,0,0,0.5);
  }

  .lang-item {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    padding: 12px 18px;
    background: transparent;
    border: none;
    color: rgba(255,255,255,0.7);
    font-family: 'Rajdhani', sans-serif;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.15s;
    text-align: left;
  }

  .lang-item:hover {
    background: rgba(34,197,94,0.1);
    color: #fff;
  }

  .lang-item.active {
    background: rgba(34,197,94,0.2);
    color: #22c55e;
  }

  .lang-item .flag { font-size: 20px; }
  .lang-item .name { flex: 1; }
  
  .lang-item .check {
    width: 16px;
    height: 16px;
    color: #22c55e;
  }

  @media (max-width: 768px) {
    .enter-btn {
      padding: 16px 40px;
      font-size: 14px;
      letter-spacing: 4px;
    }
    
    .controls, .lang-selector {
      top: 15px;
    }
    .controls { right: 15px; }
    .lang-selector { left: 15px; }
  }
`;
