import { SplitPanel, SplitView } from './SplitView.mjs';
import ThemeManager from './ThemeManager.mjs';

ThemeManager.init();

const titlebar = document.querySelector('.titlebar');

const close_btn = titlebar.querySelector('#close');
const max_btn = titlebar.querySelector('#maximize');
const max_icon = max_btn.querySelector('.codicon');
const min_btn = titlebar.querySelector('#minimize');

window.windowAPI.onWindowStateChange((is_maximized) => {
  if (is_maximized) {
    max_icon.classList.remove('codicon-chrome-maximize');
    max_icon.classList.add('codicon-chrome-restore');
  } else {
    max_icon.classList.remove('codicon-chrome-restore');
    max_icon.classList.add('codicon-chrome-maximize');
  }
});

window.windowAPI.onWindowFocusChange((is_focused) => {
  if (is_focused) {
    document.body.classList.remove('inactive');
  } else {
    document.body.classList.add('inactive');
  }
});

close_btn.addEventListener('click', () => window.windowAPI.close());
min_btn.addEventListener('click', () => window.windowAPI.minimize());
max_btn.addEventListener('click', () => window.windowAPI.maximize());

const view = new SplitView('app');

const main_panel = new SplitPanel('Initial Content', 'p1');
view.setRoot(main_panel);

const subtree = main_panel.split('horizontal');
subtree.children[1].split('horizontal')
subtree.children[1].split('vertical');