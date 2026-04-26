import Editor from "../core/Editor.mjs";
import EditorFactory from "../core/EditorFactory.mjs";

export default class FlowchartEditor extends Editor {
  constructor(options = {}) {
    super(options);

    this.canvas = null;
    this.ctx = null;
  }

  createRootElement() {
    const root = document.createElement('div');
    root.classList.add('flowchart-editor');
    root.style.position = 'relative';
    root.style.overflow = 'hidden';
    root.style.backgroundColor = 'var(--editor-background, #ffffff)';

    this.canvas = document.createElement('canvas');
    this.canvas.style.position = 'absolute';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.pointerEvents = 'none';
    root.appendChild(this.canvas);

    return root;
  }
};
