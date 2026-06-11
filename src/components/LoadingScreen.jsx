'use client';

import { useState, useEffect } from 'react';
import { getPhotoUrl } from '@/lib/supabase';

// Netflix "Tudum" Sound Synthesizer using Web Audio API
function playTudum() {
  if (typeof window === 'undefined') return;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  
  try {
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    
    // First deep hit (timpani style)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(80, now); // deep frequency
    osc1.frequency.exponentialRampToValueAtTime(35, now + 0.45);
    gain1.gain.setValueAtTime(0.9, now);
    gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    
    // Second deep hit (slightly higher, 0.12s later)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(95, now + 0.12);
    osc2.frequency.exponentialRampToValueAtTime(40, now + 0.57);
    gain2.gain.setValueAtTime(0.9, now + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.57);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);

    // High metallic/synth string swell
    const osc3 = ctx.createOscillator();
    const gain3 = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc3.type = 'sawtooth';
    osc3.frequency.setValueAtTime(140, now + 0.15);
    osc3.frequency.exponentialRampToValueAtTime(330, now + 1.2);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(120, now + 0.15);
    filter.frequency.exponentialRampToValueAtTime(1000, now + 0.9);
    
    gain3.gain.setValueAtTime(0.01, now + 0.15);
    gain3.gain.linearRampToValueAtTime(0.25, now + 0.5);
    gain3.gain.exponentialRampToValueAtTime(0.001, now + 1.6);
    
    osc3.connect(filter);
    filter.connect(gain3);
    gain3.connect(ctx.destination);
    
    osc1.start(now);
    osc1.stop(now + 0.5);
    
    osc2.start(now + 0.12);
    osc2.stop(now + 0.6);
    
    osc3.start(now + 0.15);
    osc3.stop(now + 1.7);
  } catch (err) {
    console.error('Failed to synthesize Tudum sound:', err);
  }
}

export default function LoadingScreen({ onFinished }) {
  const [phase, setPhase] = useState('profile'); // 'profile' -> 'logo' -> 'zoom' -> 'done'

  useEffect(() => {
    if (phase === 'profile') return;

    if (phase === 'logo') {
      // Phase 1: Show logo for 1.4s
      const t1 = setTimeout(() => setPhase('zoom'), 1400);
      return () => clearTimeout(t1);
    }

    if (phase === 'zoom') {
      // Phase 2: Zoom animation for 0.8s
      const t2 = setTimeout(() => setPhase('done'), 800);
      return () => clearTimeout(t2);
    }

    if (phase === 'done') {
      // Phase 3: Callback
      const t3 = setTimeout(() => onFinished && onFinished(), 500);
      return () => clearTimeout(t3);
    }
  }, [phase, onFinished]);

  const selectProfile = (name) => {
    playTudum();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('startLoveMusic'));
    }
    setPhase('logo');
  };

  return (
    <div className={`netflix-loader ${phase === 'done' ? 'hide' : ''}`}>
      {phase === 'profile' ? (
        <div className="profile-selector-container">
          <h1 className="profile-selector-title">Quem está assistindo?</h1>
          <div className="profile-list">
            <div className="profile-card" onClick={() => selectProfile('Marcos')}>
              <div className="profile-avatar Marcos">
                <div 
                  className="profile-avatar-bg-blur" 
                  style={{ backgroundImage: `url(${getPhotoUrl(10)})` }}
                />
                <img src={getPhotoUrl(10)} alt="Marcos" className="profile-avatar-img" />
              </div>
              <span className="profile-name">Marcos</span>
            </div>
            <div className="profile-card" onClick={() => selectProfile('Paula')}>
              <div className="profile-avatar Paula">
                <div 
                  className="profile-avatar-bg-blur" 
                  style={{ backgroundImage: `url(${getPhotoUrl(17)})` }}
                />
                <img src={getPhotoUrl(17)} alt="Paula" className="profile-avatar-img" />
              </div>
              <span className="profile-name">Paula</span>
            </div>
          </div>
          <button className="profile-manage-btn" onClick={() => selectProfile('Marcos')}>
            Gerenciar Perfis
          </button>
        </div>
      ) : (
        <div className={`netflix-loader-logo ${phase === 'zoom' ? 'zoom' : ''}`}>
          <div className="m-heart-p-logo">
            M<span className="heart-glowing">❤</span>P
          </div>
          {phase === 'zoom' && (
            <div className="netflix-light-warp">
              <div className="warp-line warp-red-1"></div>
              <div className="warp-line warp-pink"></div>
              <div className="warp-line warp-gold"></div>
              <div className="warp-line warp-purple"></div>
              <div className="warp-line warp-pink-2"></div>
              <div className="warp-line warp-red-2"></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

