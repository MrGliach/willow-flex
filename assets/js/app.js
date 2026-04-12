(() => {
  const button = document.querySelector('[data-action="pulse"]');
  if (button) {
    button.addEventListener('click', () => {
      button.classList.toggle('active');
      button.textContent = button.classList.contains('active')
        ? 'Готово!'
        : 'Нажми меня';
    });
  }

  const gallery = document.querySelector('[data-gallery]');
  const remoteImages = window.remoteGalleryImages;

  if (!gallery || !Array.isArray(remoteImages)) return;

  remoteImages.forEach((src, index) => {
    const img = document.createElement('img');
    img.src = src;
    img.alt = `Gallery image ${index + 1}`;
    img.loading = 'lazy';
    gallery.appendChild(img);
  });
})();
