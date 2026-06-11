'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { getMusicUrl, getPhotoUrl } from '@/lib/supabase';

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const progressRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isLoaded, setIsLoaded] = useState(false);

  const musicUrl = getMusicUrl();
  const albumArt = getPhotoUrl(25);

  const volumeRef = useRef(volume);
  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoadedMetadata = () => {
      setDuration(audio.duration);
      setIsLoaded(true);
    };
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onEnded = () => {
      setIsPlaying(false);
      audio.currentTime = 0;
    };

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('ended', onEnded);

    const handleStartMusic = () => {
      audio.volume = 0;
      audio.play().then(() => {
        setIsPlaying(true);
        
        // Soft fade-in after Tudum sound finishes
        setTimeout(() => {
          let currentVol = 0;
          const targetVol = volumeRef.current;
          const step = 0.05;
          const interval = setInterval(() => {
            currentVol = Math.min(targetVol, currentVol + step);
            audio.volume = currentVol;
            if (currentVol >= targetVol) {
              clearInterval(interval);
            }
          }, 50);
        }, 1800);
      }).catch((err) => {
        console.log('Autoplay blocked by browser or failed:', err);
      });
    };

    window.addEventListener('startLoveMusic', handleStartMusic);

    return () => {
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('ended', onEnded);
      window.removeEventListener('startLoveMusic', handleStartMusic);
    };
  }, []);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play();
        setIsPlaying(true);
      }
    } catch (err) {
      console.log('Audio play error:', err);
    }
  }, [isPlaying]);

  const handleProgressClick = useCallback((e) => {
    const audio = audioRef.current;
    const bar = progressRef.current;
    if (!audio || !bar || !duration) return;

    const rect = bar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * duration;
    audio.currentTime = newTime;
  }, [duration]);

  const handleVolumeChange = useCallback((e) => {
    const audio = audioRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newVolume = Math.max(0, Math.min(1, clickX / rect.width));
    setVolume(newVolume);
    if (audio) audio.volume = newVolume;
  }, []);

  const skipBack = useCallback(() => {
    const audio = audioRef.current;
    if (audio) audio.currentTime = Math.max(0, audio.currentTime - 10);
  }, []);

  const skipForward = useCallback(() => {
    const audio = audioRef.current;
    if (audio) audio.currentTime = Math.min(duration, audio.currentTime + 10);
  }, [duration]);

  const formatTime = (time) => {
    if (!time || isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="music-player">
      <audio ref={audioRef} src={musicUrl} preload="metadata" />

      {/* Song Info */}
      <div className="player-info">
        <img src={albumArt} alt="Album art" className="player-album-art" />
        <div className="player-song-details">
          <span className="player-badge">TRILHA SONORA ORIGINAL</span>
          <div className="player-song-name">Nossa Música ❤️</div>
          <div className="player-artist">Marcos & Paula</div>
        </div>
      </div>

      {/* Controls */}
      <div className="player-controls">
        <div className="player-controls-buttons">
          <button className="player-btn" onClick={skipBack} aria-label="Voltar 10s" title="Voltar 10s">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M11 18V6l-8.5 6 8.5 6zm.5-6l8.5 6V6l-8.5 6z"/>
            </svg>
          </button>
          <button
            className="player-btn play-pause"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar' : 'Tocar'}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>
          <button className="player-btn" onClick={skipForward} aria-label="Avançar 10s" title="Avançar 10s">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M4 18l8.5-6L4 6v12zm9-12v12l8.5-6L13 6z"/>
            </svg>
          </button>
        </div>

        <div className="player-progress-section">
          <span className="player-time">{formatTime(currentTime)}</span>
          <div
            className="player-progress-bar"
            ref={progressRef}
            onClick={handleProgressClick}
          >
            <div
              className="player-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="player-time">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume & Waves */}
      <div className="player-right">
        <div className={`music-waves ${isPlaying ? '' : 'paused'}`}>
          <span className="wave" />
          <span className="wave" />
          <span className="wave" />
          <span className="wave" />
          <span className="wave" />
        </div>

        <div className="player-volume">
          <button
            className="player-btn volume-icon"
            onClick={() => {
              const newVol = volume > 0 ? 0 : 0.7;
              setVolume(newVol);
              if (audioRef.current) audioRef.current.volume = newVol;
            }}
            aria-label="Volume"
          >
            {volume === 0 ? (
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.21.05-.42.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
              </svg>
            ) : volume < 0.5 ? (
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M18.5 12c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
              </svg>
            )}
          </button>
          <div className="player-volume-bar" onClick={handleVolumeChange}>
            <div
              className="player-progress-fill"
              style={{ width: `${volume * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
