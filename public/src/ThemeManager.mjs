const ThemeManager = {
  currentTheme: 'dark',

  init() {
    const saved = localStorage.getItem('app-theme') || 'dark';
    return this.loadTheme(saved);
  },

  async loadTheme(name) {
    this.currentTheme = name;
    document.documentElement.setAttribute('data-theme', name);
    localStorage.setItem('app-theme', name);

    const theme = await window.themeAPI.load(name);
    this.applyTheme(theme);
  },

  applyTheme(theme) {
    for (const [key, value] of Object.entries(theme.colors)) {
      const cssVar = `--${key.replace(/\./g, '-')}`;
      document.documentElement.style.setProperty(cssVar, value);
    }
  },

  async listThemes() {
    return await window.themeAPI.list();
  }
};

Object.seal(ThemeManager);

export default ThemeManager;