// ===== MULTIMEDIA - Videos locales =====
const videoModal = document.getElementById('videoModal');
const localVideo = document.getElementById('localVideo');
const closeModalBtn = document.querySelector('.close-modal');
const modalOverlay = document.querySelector('.modal-overlay');

document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => {
    const videoSrc = card.getAttribute('data-video');
    
    // Cargar el video local
    localVideo.src = videoSrc;
    localVideo.load();
    
    // Mostrar modal y reproducir
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Intentar reproducir automáticamente
    localVideo.play().catch(e => {
      console.log('Autoplay bloqueado, el usuario debe darle play');
    });
  });
});

function closeVideoModal() {
  videoModal.classList.remove('active');
  localVideo.pause();
  localVideo.removeAttribute('src'); // Liberar el video
  localVideo.load();
  document.body.style.overflow = '';
}

closeModalBtn.addEventListener('click', closeVideoModal);
modalOverlay.addEventListener('click', closeVideoModal);

// Cerrar con Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && videoModal.classList.contains('active')) {
    closeVideoModal();
  }
});