'use client';

import { useState, useRef, useCallback } from 'react';
import { getPhotoUrl } from '@/lib/supabase';

export default function PhotoCarousel({ title, photos, isTop10 = false }) {
  const trackRef = useRef(null);
  const [showLeftBtn, setShowLeftBtn] = useState(false);
  const [showRightBtn, setShowRightBtn] = useState(true);

  const handleScroll = useCallback(() => {
    if (!trackRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
    setShowLeftBtn(scrollLeft > 10);
    setShowRightBtn(scrollLeft + clientWidth < scrollWidth - 10);
  }, []);

  const scroll = (direction) => {
    if (!trackRef.current) return;
    const scrollAmount = trackRef.current.clientWidth * 0.75;
    trackRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  const progressWidths = [65, 30, 90, 45, 100, 20, 75, 55, 85, 40, 95, 60, 35, 80, 50, 70, 25, 88, 42, 15, 92, 68, 38, 78, 52];

  return (
    <section className="carousel-section">
      <h2 className="carousel-title">{title}</h2>
      <div className="carousel-wrapper">
        {showLeftBtn && (
          <button
            className="carousel-btn left"
            onClick={() => scroll('left')}
            aria-label="Scroll left"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
            </svg>
          </button>
        )}
        <div
          className="carousel-track"
          ref={trackRef}
          onScroll={handleScroll}
        >
          {photos.map((photoNum, index) => (
            <div
              key={`${photoNum}-${index}`}
              className={`carousel-card ${isTop10 ? 'top10-card' : ''}`}
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(
                    new CustomEvent('openPhotoModal', {
                      detail: { photoIndex: index, photos },
                    })
                  );
                }
              }}
            >
              {isTop10 && (
                <div className="top10-rank">
                  <span className="top10-number">{index + 1}</span>
                </div>
              )}
              <div className="card-image-wrapper">
                <div 
                  className="card-image-bg-blur" 
                  style={{ backgroundImage: `url(${getPhotoUrl(photoNum)})` }}
                />
                <img
                  src={getPhotoUrl(photoNum)}
                  alt={`Marcos & Paula - Momento ${photoNum}`}
                  className="card-image-main"
                  loading="lazy"
                />
              </div>
              <div className="card-hover-info">
                <div className="card-hover-buttons">
                  <button className="card-btn-circle card-btn-play" aria-label="Ver foto">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                      <path d="M6 4l15 8-15 8V4z"/>
                    </svg>
                  </button>
                  <button className="card-btn-circle" aria-label="Favoritar">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </button>
                </div>
                <div className="card-hover-meta">
                  <span className="card-hover-match">98% relevante</span>
                  <span className="card-hover-tag">Ep. {photoNum}</span>
                </div>
                <div className="card-hover-tags">
                  <span>Romance</span>
                  <span className="tag-dot">•</span>
                  <span>Amor</span>
                  <span className="tag-dot">•</span>
                  <span>Felicidade</span>
                </div>
              </div>
              <div
                className="card-progress"
                style={{ width: `${progressWidths[photoNum - 1] || 50}%` }}
              />
            </div>
          ))}
        </div>
        {showRightBtn && (
          <button
            className="carousel-btn right"
            onClick={() => scroll('right')}
            aria-label="Scroll right"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
              <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
