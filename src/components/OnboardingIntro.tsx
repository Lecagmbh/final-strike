// ============================================
// FINAL STRIKE - ONBOARDING INTRO
// Shows after login when creating a nation
// Video already has text + sound baked in
// ============================================

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../i18n';

interface OnboardingIntroProps {
  playerName: string;
  onComplete: () => void;
}

export default function OnboardingIntro({ playerName, onComplete }: OnboardingIntroProps) {
  const { t } = useTranslation();
  const [showSkip, setShowSkip] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSkip(true), 2000);
    return () => clearTimeout(timer);
  }, []);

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
      className="onboarding-intro"
      initial={{ opacity: 1 }}
      animate={{ opacity: isEnding ? 0 : 1 }}
      transition={{ duration: 1 }}
    >
      <style>{styles}</style>

      {/* Main Video */}
      <video
        ref={videoRef}
        className="intro-video"
        autoPlay
        playsInline
        onEnded={handleVideoEnd}
      >
        <source src="/videos/onboarding-intro.mp4" type="video/mp4" />
      </video>

      {/* Fallback */}
      <div className="fallback-bg" />
      <div className="vignette" />

      {/* Player Name Overlay - shows at end */}
      <AnimatePresence>
        {videoEnded && (
          <motion.div
            className="player-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.p
              className="welcome-label"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {t('onboarding', 'commander')}
            </motion.p>
            
            <motion.h1
              className="player-name"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, type: 'spring', damping: 10 }}
            >
              {playerName.toUpperCase()}
            </motion.h1>

            <motion.button
              className="create-btn"
              onClick={handleSkip}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <span className="btn-glow" />
              {t('onboarding', 'createNation')}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip Button */}
      <div className="controls">
        <AnimatePresence>
          {showSkip && !videoEnded && (
            <motion.button
              className="skip-btn"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              onClick={handleSkip}
            >
              {t('common', 'skip')} →
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&display=swap');

  .onboarding-intro {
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
    background: linear-gradient(135deg, #0a1a0a 0%, #0a0a1a 50%, #1a0a0a 100%);
    z-index: -1;
  }

  .vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%);
    pointer-events: none;
  }

  .player-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: rgba(0,0,0,0.4);
    z-index: 20;
    text-align: center;
    padding: 40px;
  }

  .welcome-label {
    font-size: 18px;
    letter-spacing: 12px;
    color: rgba(255,255,255,0.5);
    text-transform: uppercase;
    margin-bottom: 15px;
  }

  .player-name {
    font-family: 'Orbitron', monospace;
    font-size: 80px;
    font-weight: 900;
    background: linear-gradient(180deg, #fff 0%, #22c55e 60%, #15803d 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 0 60px rgba(34,197,94,0.4));
    letter-spacing: 8px;
    margin-bottom: 50px;
  }

  .create-btn {
    position: relative;
    padding: 20px 60px;
    font-family: 'Orbitron', monospace;
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 5px;
    color: #000;
    background: linear-gradient(180deg, #22c55e 0%, #15803d 100%);
    border: none;
    border-radius: 8px;
    cursor: pointer;
    overflow: hidden;
    text-transform: uppercase;
    box-shadow: 0 0 60px rgba(34,197,94,0.4);
  }

  .create-btn .btn-glow {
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
    z-index: 30;
  }

  .skip-btn {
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

  .skip-btn:hover {
    background: rgba(255,255,255,0.1);
    border-color: rgba(255,255,255,0.3);
    color: #fff;
  }

  @media (max-width: 768px) {
    .player-name {
      font-size: 40px;
      letter-spacing: 4px;
    }
    
    .create-btn {
      padding: 16px 40px;
      font-size: 14px;
    }
    
    .controls {
      top: 15px;
      right: 15px;
    }
  }
`;
