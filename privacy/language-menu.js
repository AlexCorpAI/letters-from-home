const languageMenu = document.querySelector('.language-menu');

document.addEventListener('click', ({ target }) => {
  if (!languageMenu.contains(target)) languageMenu.open = false;
});

document.addEventListener('keydown', ({ key }) => {
  if (key !== 'Escape' || !languageMenu.open) return;
  languageMenu.open = false;
  languageMenu.querySelector('summary').focus();
});
