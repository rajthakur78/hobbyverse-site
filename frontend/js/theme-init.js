(function () {
  try {
    var theme = localStorage.getItem('hv_theme');
    if (theme === 'light' || theme === 'dark') {
      document.documentElement.dataset.theme = theme;
    }
  } catch (err) {
  }
})();
