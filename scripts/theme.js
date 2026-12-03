export function initTheme() {
  const root = document.documentElement;
  const themes = ['dark', 'blue', 'brown'];
  const themeChoices = [...document.querySelectorAll('[data-palette]')];
  let storedTheme;
  try {
    storedTheme = localStorage.getItem('personal-palette');
  } catch { /* Preferences are optional when storage is unavailable. */ }
  function setTheme(theme) {
    root.dataset.theme = theme;
    themeChoices.forEach(button => {
      const selected = button.dataset.palette === theme;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
  }
  setTheme(themes.includes(storedTheme) ? storedTheme : 'dark');
  themeChoices.forEach(button => button.addEventListener('click', () => {
    setTheme(button.dataset.palette);
    try { localStorage.setItem('personal-palette', root.dataset.theme); } catch {}
  }));
}
