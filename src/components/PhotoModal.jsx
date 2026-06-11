'use client';

import { useState, useEffect, useCallback } from 'react';
import { getPhotoUrl } from '@/lib/supabase';

// 25 mensagens de amor únicas — uma para cada foto
const loveMessages = [
  {
    title: "Escadaria Colorida",
    message: "Nosso dia sob o sol na escadaria colorida. Cada degrau com você é um passo em direção a um futuro lindo juntos! 🌈☀️"
  },
  {
    title: "Pôr do Sol nas Dunas",
    message: "Assistindo ao pôr do sol nas dunas. Com você, o fim de tarde é sempre um espetáculo perfeito e cheio de calor. 🌅💛"
  },
  {
    title: "Sorrisos de Verão",
    message: "Mais um dia perfeito de sol e mar. Nossos sorrisos dizem tudo: a felicidade é simples quando estamos juntos! 🌊🏖️"
  },
  {
    title: "Brisa do Amor",
    message: "O vento levando nossos cabelos e o amor guiando nossos passos. Juntos nas dunas, encarando qualquer brisa da vida. 🍃💑"
  },
  {
    title: "Dia de Sol no Jardim",
    message: "Momentos leves no jardim da piscina. Seu sorriso ilumina o dia muito mais do que o próprio sol! 🌴☀️"
  },
  {
    title: "Paz no Pier",
    message: "Nossos momentos de tranquilidade à beira da água. Com você, a vida flui leve e em paz como o lago. 🪵💧"
  },
  {
    title: "Olhar de Amor",
    message: "Olhando nos seus olhos com a imensidão do céu e da água nos abraçando. Meu coração é e sempre será inteiramente seu. 💙✨"
  },
  {
    title: "Caminhos e Rios",
    message: "Explorando rios e caminhos novos. Estar com você é ter a certeza de que a nossa maior aventura é a própria vida. 🏞️❤️"
  },
  {
    title: "Força da Natureza",
    message: "Nas quedas d'água, renovando nossas energias. O nosso amor é assim: uma força natural, constante e revigorante. 💦🙏"
  },
  {
    title: "Parque de Diversões",
    message: "Noites mágicas na roda-gigante. Entre luzes, risadas e muito sorvete, a vida com você é um eterno carrossel de alegria! 🎡🍦"
  },
  {
    title: "Nossa Sintonia",
    message: "Estilosos e prontos para curtir a noite! Curtir cada show da vida ao seu lado é e sempre será minha trilha sonora favorita. 🎶🎸"
  },
  {
    title: "Fim de Tarde",
    message: "Um brinde aos finais de tarde especiais. Seu abraço de lado é o melhor aconchego que existe no mundo. 🌅🍻"
  },
  {
    title: "Cachoeira do Amor",
    message: "Sentindo a água correr e o seu calor me abraçando por trás. Você é o meu refúgio e o meu porto seguro mais bonito. 🌊💖"
  },
  {
    title: "Encanto na Praia",
    message: "Encantadora de passarinhos! Sua leveza atrai toda a beleza do mundo, e eu sou o mais sortudo por estar ao seu lado. 🦜🌴"
  },
  {
    title: "Só Nós Dois",
    message: "Apenas nós dois na praia, em meio à imensidão. Quando olho para você, o resto do mundo simplesmente desaparece. 🏖️💞"
  },
  {
    title: "Abençoados",
    message: "Agradecendo por estarmos juntos e pedindo bênçãos para nossa caminhada. Nosso amor é abençoado e protegido. 🛐✨"
  },
  {
    title: "Amor e Carinho",
    message: "Seu carinho e amor com o nosso amigo de quatro patas mostram a alma linda e bondosa que você tem. Impossível não se apaixonar ainda mais. 🐶❤️"
  },
  {
    title: "Nosso Momento",
    message: "Relaxando e curtindo nossa própria bolha de felicidade. Cada mergulho com você limpa a alma e aquece o coração. 🏊‍♂️💧"
  },
  {
    title: "Porta-Retratos",
    message: "Nossa história eternizada na porta da geladeira. Pequenos registros diários de uma vida inteira cheia de amor e parceria. 📸🏡"
  },
  {
    title: "Beijo Roubado",
    message: "Um beijo de carinho no meio da festa. Celebrar a vida e o nosso amor ao seu lado faz qualquer momento se tornar inesquecível. 💋✨"
  },
  {
    title: "Aconchego do Lar",
    message: "Preguiça gostosa de domingo no sofá. Não preciso de nada além de você, nosso abraço apertado e nossa paz. 🛋️🍺"
  },
  {
    title: "Brinde a Dois",
    message: "Jantares especiais e conversas infinitas. Cada brinde é uma promessa de muitos e muitos outros anos felizes juntos. 🥂🍽️"
  },
  {
    title: "Noite de Risadas",
    message: "Noites frescas de conversa e cumplicidade. Seu riso largo ao meu lado é a maior e melhor das minhas felicidades. 🌌😊"
  },
  {
    title: "Meu Abrigo",
    message: "Olhando para o mesmo horizonte e sabendo que estamos construindo algo eterno. Você me completa de todas as formas. 🧢🖤"
  },
  {
    title: "O Começo de Tudo",
    message: "A cartinha que guarda o início de nossa história: 'Feliz uma semana de nosso encontro... Agora mereço 1 bjin haha'. E você ganhou meu coração para sempre! 📝❤️"
  }
];

export default function PhotoModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [photos, setPhotos] = useState([]);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isSlideshow, setIsSlideshow] = useState(false);

  useEffect(() => {
    const handleOpen = (e) => {
      const { photoIndex, photos: photoList, autoPlay } = e.detail;
      setPhotos(photoList);
      setCurrentIndex(photoIndex);
      setIsOpen(true);
      setIsSlideshow(!!autoPlay);
      setImageLoaded(false);
      document.body.style.overflow = 'hidden';
    };

    window.addEventListener('openPhotoModal', handleOpen);
    return () => window.removeEventListener('openPhotoModal', handleOpen);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setIsSlideshow(false);
    document.body.style.overflow = '';
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
    setImageLoaded(false);
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
    setImageLoaded(false);
  }, [photos.length]);

  useEffect(() => {
    if (!isOpen || !isSlideshow || photos.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
      setImageLoaded(false);
    }, 4000);

    return () => clearInterval(interval);
  }, [isOpen, isSlideshow, photos.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, close, goNext, goPrev]);

  // Touch/swipe support for mobile
  useEffect(() => {
    if (!isOpen) return;

    let startX = 0;
    let startY = 0;

    const onTouchStart = (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const onTouchEnd = (e) => {
      const diffX = e.changedTouches[0].clientX - startX;
      const diffY = e.changedTouches[0].clientY - startY;

      // Only horizontal swipe (ignore vertical scrolls)
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 60) {
        if (diffX > 0) goPrev();
        else goNext();
      }
    };

    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [isOpen, goNext, goPrev]);

  if (!isOpen || photos.length === 0) return null;

  const currentPhotoNum = photos[currentIndex];
  const isTitleCard = currentPhotoNum === 'title-card';
  const messageData = !isTitleCard ? loveMessages[(currentPhotoNum - 1) % loveMessages.length] : null;

  return (
    <div className="modal-overlay" onClick={close}>
      <button className="modal-close" onClick={close} aria-label="Fechar">
        ✕
      </button>
      <button
        className="modal-nav prev"
        onClick={(e) => { e.stopPropagation(); goPrev(); }}
        aria-label="Foto anterior"
      >
        ‹
      </button>

      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {isTitleCard ? (
          <div className="title-card-container">
            <div className="title-card-heart">❤️</div>
            <h1 className="title-card-main-title">FELIZ DIA DOS NAMORADOS</h1>
            <h2 className="title-card-names-title">MARCOS & PAULA</h2>
            <p className="title-card-subtitle">Nossa História de Amor Original</p>
            <div className="title-card-play-indicator">
              <span className="play-triangle">▶</span> Iniciando Maratona de Momentos...
            </div>
          </div>
        ) : (
          <>
            <div className="modal-image-container">
              <div 
                className="modal-image-bg-blur" 
                style={{ backgroundImage: `url(${getPhotoUrl(currentPhotoNum)})` }}
              />
              <img
                src={getPhotoUrl(currentPhotoNum)}
                alt={`Marcos & Paula - ${messageData?.title}`}
                key={currentPhotoNum}
                onLoad={() => setImageLoaded(true)}
                className={`modal-image-main ${imageLoaded ? 'loaded' : ''}`}
              />
            </div>

            {/* Love message overlay */}
            <div className={`modal-love-message ${imageLoaded ? 'visible' : ''}`}>
              <div className="love-message-content">
                <span className="love-message-icon">❤️</span>
                <h3 className="love-message-title">{messageData?.title}</h3>
                <p className="love-message-text">{messageData?.message}</p>
              </div>
            </div>
          </>
        )}
      </div>

      <button
        className="modal-nav next"
        onClick={(e) => { e.stopPropagation(); goNext(); }}
        aria-label="Próxima foto"
      >
        ›
      </button>
      <div className="modal-counter">
        {currentIndex + 1} / {photos.length}
      </div>
    </div>
  );
}
