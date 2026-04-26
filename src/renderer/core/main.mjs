import EditorFactory from "./EditorFactory.mjs";
import theme_manager from "./ThemeManager.mjs";

theme_manager.init();

const close_btn = document.querySelector('.control.close');
const minimize_btn = document.querySelector('.control.minimize');
const maximize_btn = document.querySelector('.control.maximize');
const maximize_icon = maximize_btn.querySelector('.codicon');
const content = document.querySelector('#app');

close_btn.addEventListener('click',     () => window.windowAPI.close());
minimize_btn.addEventListener('click',  () => window.windowAPI.minimize());
maximize_btn.addEventListener('click',  () => window.windowAPI.maximize());

window.windowAPI.onStateChanged(
  (state) => {

    switch (state.type) {
    case 'maximized':

      maximize_icon.classList.add('codicon-chrome-restore');
      maximize_icon.classList.remove('codicon-chrome-maximize');
    break;
    case 'unmaximized':

      maximize_icon.classList.add('codicon-chrome-maximize');
      maximize_icon.classList.remove('codicon-chrome-restore');
    break;
    }
  });

import('../editors/FlowchartEditor.mjs')
  .then(({ default : editor }) => {
    EditorFactory.register('flowchart', editor);

    const fce = EditorFactory.create('flowchart');
    fce.render(content);
  });
