'use client';
 
import { useState, useEffect } from 'react';
import { getPhotoUrl } from '@/lib/supabase';
 
export default function HeroBanner() {
  const [hearts, setHearts] = useState([]);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
 
  useEffect(() => {
    const generated = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 18 + 8,
      duration: Math.random() * 8 + 5,
      delay: Math.random() * 6,
      opacity: Math.random() * 0.3 + 0.05,
    }));
    setHearts(generated);
  }, []);
 
  const handlePlay = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('openPhotoModal', {
          detail: {
            photoIndex: 0,
            photos: ['title-card', ...Array.from({ length: 25 }, (_, i) => i + 1)],
            autoPlay: true,
          },
        })
      );
    }
  };
 
  const handleNossaHistoria = () => {
    setIsInfoOpen(true);
  };
 
  return (
    <section className="hero-banner">
      <div className="hero-background">
        <div 
          className="hero-image-bg-blur" 
          style={{ backgroundImage: `url(${getPhotoUrl(2)})` }}
        />
        <img
          src={getPhotoUrl(2)}
          alt="Marcos e Paula - Pôr do Sol nas Dunas"
          className="hero-image"
        />
        <div className="hero-overlay" />
        <div className="hero-vignette" />
      </div>
 
      <div className="hero-particles">
        {hearts.map((heart) => (
          <span
            key={heart.id}
            className="floating-heart"
            style={{
              left: `${heart.left}%`,
              top: `${heart.top}%`,
              fontSize: `${heart.size}px`,
              animationDuration: `${heart.duration}s`,
              animationDelay: `${heart.delay}s`,
              opacity: heart.opacity,
            }}
          >
            ❤
          </span>
        ))}
      </div>
 
      <div className="hero-content">
        <div className="hero-top-info">
          <span className="netflix-n">M❤P</span>
          <span className="hero-series-label">S É R I E</span>
        </div>
        <h1 className="hero-title">Marcos & Paula</h1>
        <div className="hero-meta">
          <span className="hero-match">99% relevante</span>
          <span className="hero-year">2026</span>
          <span className="hero-rating">A</span>
          <span className="hero-duration">1 Temporada</span>
          <span className="hero-quality">4K Ultra HD</span>
        </div>
        <p className="hero-subtitle">
          Uma história de amor real que merece ser maratonada. Cada momento juntos 
          é um episódio inesquecível de cumplicidade, risadas e carinho eterno. 💕
        </p>
        <div className="hero-buttons">
          <button className="btn-play" onClick={handlePlay}>
            <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M6 4l15 8-15 8V4z"/>
            </svg>
            Assistir
          </button>
          <button className="btn-info" onClick={handleNossaHistoria}>
            <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
              <line x1="12" y1="16" x2="12" y2="12" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="8" r="1"/>
            </svg>
            Mais Informações
          </button>
        </div>
      </div>
 
      {/* Netflix-style Details Modal (Nossa História) */}
      {isInfoOpen && (
        <div className="info-modal-overlay" onClick={() => setIsInfoOpen(false)}>
          <div className="info-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="info-modal-close" onClick={() => setIsInfoOpen(false)} aria-label="Fechar">✕</button>
            <div className="info-modal-hero">
              <div 
                className="info-modal-bg-blur" 
                style={{ backgroundImage: `url(${getPhotoUrl(15)})` }}
              />
              <img src={getPhotoUrl(15)} alt="Marcos e Paula" className="info-modal-img" />
              <div className="info-modal-hero-overlay" />
              <h2 className="info-modal-title">Marcos & Paula</h2>
            </div>
            <div className="info-modal-details">
              <div className="info-modal-left">
                <div className="info-modal-meta">
                  <span className="info-modal-match">99% Relevante</span>
                  <span className="info-modal-year">2026</span>
                  <span className="info-modal-rating">A</span>
                  <span className="info-modal-seasons">1 Temporada</span>
                </div>
                <p className="info-modal-synopsis">
                  Uma história real de amor que começou com um simples encontro e se transformou em uma linda jornada extraordinária. 
                  De passeios nas dunas ao pôr do sol e cachoeiras revigorantes a noites de festa, risadas sinceras e o aconchego do lar, 
                  Marcos e Paula provam que a verdadeira felicidade reside na cumplicidade, no carinho diário e em sonhar juntos.
                </p>
              </div>
              <div className="info-modal-right">
                <p><strong>Estrelando:</strong> Marcos & Paula</p>
                <p><strong>Gêneros:</strong> Romance Inspirador, Aventura Romântica, Baseado na Vida Real</p>
                <p><strong>Características:</strong> Emocionante, Apaixonante, Sensível, Cheio de Brilho</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
