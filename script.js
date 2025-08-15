document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('hero-video');
  const volumeBtn = document.getElementById('volume-btn');

  if (!video || !volumeBtn) return; // ids errados ou elementos não existem

  // Estado inicial: mudo para permitir autoplay
  video.muted = true;
  video.volume = 1; // garante volume após desmutar

  const setMutedUI = (muted) => {
    volumeBtn.innerHTML = muted
      ? '<ion-icon name="volume-mute-outline"></ion-icon>'
      : '<ion-icon name="volume-high-outline"></ion-icon>';
    volumeBtn.setAttribute('aria-pressed', String(!muted));
  };

  setMutedUI(true);

  // Alguns navegadores precisam de um play() no gesto do usuário
  const unmuteAndPlay = async () => {
    try {
      video.muted = false;
      video.volume = 1;
      // tentar tocar novamente após o gesto do usuário
      await video.play();
      setMutedUI(false);
    } catch (e) {
      // Se falhar, volta para mudo e mostra ícone correspondente
      video.muted = true;
      setMutedUI(true);
      console.warn('Navegador bloqueou o áudio, erro:', e);
    }
  };

  const mute = () => {
    video.muted = true;
    setMutedUI(true);
  };

  volumeBtn.addEventListener('click', () => {
    if (video.muted || video.volume === 0) {
      unmuteAndPlay();
    } else {
      mute();
    }
  });
});




