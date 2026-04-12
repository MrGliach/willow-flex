(() => {
  const button = document.querySelector('[data-action="pulse"]');
  if (!button) return;

  button.addEventListener('click', () => {
    button.classList.toggle('active');
    button.textContent = button.classList.contains('active')
      ? 'Готово!'
      : 'Нажми меня';
  });
})();
