const theme_manager = {
  current_theme: 'dark',

  init() {
    const saved = localStorage.getItem('app-theme') || 'dark';
    return this.loadTheme(saved);
  },
  async loadTheme(name) {

    this.current_theme = name;
    localStorage.setItem('app-theme', name);
    
    const theme = await window.themeAPI.read(name);
    this.applyTheme(theme);
  },
  applyTheme(theme) {

    for (const [key, value] of Object.entries(theme.colors)) {

      const css_var = `--${key.replaceAll('.', '-')}`;
      document.documentElement.style.setProperty(css_var, value);
    }
  },
  async listThemes() {

    return await window.themeAPI.list();
  },
};

Object.seal(theme_manager);

export default theme_manager;
