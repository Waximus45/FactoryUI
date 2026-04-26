export default class Editor {
  constructor(options = {}) {
    this.options = { ...options };
    this.id = options.id || this.generateId();
    this.type = this.constructor.name;

    this.isRendered = false;
    this.isDestroyed = false;

    this.container = null;
    this.rootElement = null;

    this.events = new Map();

    this.hooks = {
      beforeInit:     [],
      afterInit:      [],
      beforeRender:   [],
      afterRender:    [],
      afterRefresh:   [],
      beforeDestroy:  [],
      afterDestroy:   []
    };

    this.data = options.data || null;

    this.isDirty = false;

    this.init();
  }

  init() {
    this.runHook('beforeInit');
    this.setupDefaultEventHandlers();
    this.runHook('afterInit');
  }

  setupDefaultEventHandlers() {
    this.on('change', () => {
      this.isDirty = true;
    });
  }

  render(container) {
    if (this.isDestroyed)
      throw new Error('Cannot render a destroyed editor');
    if (this.isRendered) {
      console.warn('Editor already rendered, moving to new container');
      this.detachFromDOM();
    }
    this.runHook('beforeRender', container);

    this.container = container;

    this.rootElement = this.createRootElement();

    this.rootElement.classList.add('editor-root', `editor-${this.type.toLowerCase()}`);
    this.rootElement.setAttribute('data-editor-id', this.id);
    this.rootElement.setAttribute('data-editor-type', this.type);

    container.appendChild(this.rootElement);

    this.renderContent();

    this.bindEvents();

    this.isRendered = true;
    this.runHook('afterRender', this.rootElement);

    return this.rootElement;
  }

  createRootElement() {
    const div = document.createElement('div');
    div.style.position = 'relative';
    div.style.width = '100%';
    div.style.height = '100%';
    div.style.overflow = 'auto';
    return div;
  }

  renderContent() {
    if (this.constructor === Editor) {
      console.warn('renderContent() not implemented in base Editor');
    }
  }

  refresh() {
    if (!this.isRendered) return;
    this.renderContent();
    this.runHook('afterRefresh');
  }

  detachFromDOM() {
    if (this.rootElement && this.rootElement.parentNode) {
      this.rootElement.parentNode.removeChild(this.rootElement);
    }
    this.isRendered = false;
  }

  destroy() {
    if (this.isDestroyed) return;

    this.runHook('beforeDestroy');

    this.events.clear();

    this.detachFromDOM();

    this.container = null;
    this.rootElement = null;

    this.isDestroyed = true;
    this.runHook('afterDestroy');
  }

  on(event, callback) {
    if (!this.events.has(event))
      this.events.set(event, new Set());
    this.events.get(event).add(callback);

    return () => this.off(event, callback);
  }

  off(event, callback) {
    if (!this.events.has(event)) return;
    this.events.get(event).delete(callback);
  }

  trigger(event, ...args) {
    if (this.events.has(event)) {
      this.events.get(event).forEach(cb => {
        try {
          cb(...args);
        } catch (e) {
          console.error(`Error in event handler for "${event}":`, e);
        }
      });
    }

    if (window.__globalEditorEvents && window.__globalEditorEvents[event]) {
      window.__globalEditorEvents[event].forEach(cb => {
        cb(...args);
      });
    }
  }

  hook(name, callback) {
    if (this.hooks[name]) {
      this.hooks[name].push(callback);
    } else {
      console.warn(`Unknown hook: ${name}`);
    }
  }

  runHook(name, ...args) {
    if (this.hooks[name]) {
      this.hooks[name].forEach(cb => {
        try {
          cb(this, ...args);
        } catch (e) {
          console.error(`Error in hook "${name}":`, e);
        }
      });
    }
  }

  getData() {
    return this.data || {};
  }

  setData(data) {
    this.data = data;
    this.isDirty = false;
    this.refresh();
  }

  toJSON() {
    return {
      id: this.id,
      type: this.type,
      data: this.getData(),
      options: this.options
    };
  }

  fromJSON(json) {
    this.id = json.id;
    this.setData(json.data);
    this.options = { ...this.options,  ...json.options };
  }

  generateId() {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }

  bindEvents() {}

  unbindEvents() {}

  focus() {
    if (this.rootElement)
      this.rootElement.focus();
  }

  getElement() {
    return this.rootElement;
  }

  isDirtyState() {
    return this.isDirty;
  }

  resetDirtyState() {
    this.isDirty = false;
  }
};
