// Theme Toggle Management (Local Storage + System Prefs) + RTL Init
(function () {
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
  } else {
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = systemPrefersDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }

  // RTL Support check
  const currentDir = localStorage.getItem('layout-dir');
  if (currentDir === 'rtl') {
    document.documentElement.setAttribute('dir', 'rtl');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  
  function updateToggleButtons(theme) {
    themeToggleBtns.forEach(btn => {
      const icon = btn.querySelector('i');
      if (icon) {
        if (theme === 'dark') {
          icon.className = 'bi bi-sun-fill';
          btn.setAttribute('aria-label', 'Switch to light theme');
        } else {
          icon.className = 'bi bi-moon-stars-fill';
          btn.setAttribute('aria-label', 'Switch to dark theme');
        }
      }
    });
  }

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
  updateToggleButtons(initialTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateToggleButtons(newTheme);
      
      // Dispatch custom event for charts or components to redraw
      window.dispatchEvent(new CustomEvent('themechanged', { detail: { theme: newTheme } }));
    });
  });

  // RTL Toggle logic
  const rtlToggleBtns = document.querySelectorAll('.rtl-toggle-btn');
  
  function updateRtlToggleButtons(dir) {
    rtlToggleBtns.forEach(btn => {
      if (dir === 'rtl') {
        btn.innerText = 'LTR';
        btn.setAttribute('aria-label', 'Switch to left to right layout');
      } else {
        btn.innerText = 'RTL';
        btn.setAttribute('aria-label', 'Switch to right to left layout');
      }
    });
  }

  const initialDir = document.documentElement.getAttribute('dir') || 'ltr';
  updateRtlToggleButtons(initialDir);

  rtlToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
      const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
      
      if (newDir === 'rtl') {
        document.documentElement.setAttribute('dir', 'rtl');
        localStorage.setItem('layout-dir', 'rtl');
      } else {
        document.documentElement.removeAttribute('dir');
        localStorage.setItem('layout-dir', 'ltr');
      }
      updateRtlToggleButtons(newDir);
      
      // Dispatch layout direction change event
      window.dispatchEvent(new CustomEvent('dirchanged', { detail: { dir: newDir } }));
    });
  });
});
