'use client';

import { useState, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import LoadingScreen from '@/components/LoadingScreen';
import HeroBanner from '@/components/HeroBanner';
import PhotoCarousel from '@/components/PhotoCarousel';
import PhotoModal from '@/components/PhotoModal';
import MusicPlayer from '@/components/MusicPlayer';
import Footer from '@/components/Footer';
import { photoCategories } from '@/lib/supabase';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingFinished = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen onFinished={handleLoadingFinished} />}

      <Navbar />
      <main style={{ opacity: isLoading ? 0 : 1, transition: 'opacity 0.5s ease' }}>
        <HeroBanner />

        <div className="content-section" id="galeria">
          {photoCategories.map((category, idx) => (
            <PhotoCarousel
              key={category.id}
              title={category.title}
              photos={category.photos}
              isTop10={idx === 0}
            />
          ))}
        </div>

        <Footer />
      </main>

      <PhotoModal />
      <MusicPlayer />
    </>
  );
}
