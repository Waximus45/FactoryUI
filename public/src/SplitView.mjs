export class SplitNode {
  constructor(id = crypto.randomUUID(), flex_grow = 1) {
    this.id = id;
    this.flex_grow = flex_grow;
    this.parent = null;
    this.dom_element = null;
  }

  updateFlex() {
    if (this.dom_element) {
      this.dom_element.style.flexGrow = this.flex_grow;
    }
  }

  replaceSelfWith(node) {
    if (this.parent) {
      this.parent.replaceChild(this, node);
    } else if (this.view) {
      this.view.setRoot(node);
    }
  }
}

export class SplitGroup extends SplitNode {
  constructor(orientation = 'horizontal', id, flex_grow) {
    super(id, flex_grow);
    this.orientation = orientation;
    this.children = [];
  }

  addChild(node) {
    node.parent = this;
    this.children.push(node);
  }

  replaceChild(replace, node) {
    const index = this.children.indexOf(replace);
    if (index !== -1) {
      node.parent = this;
      this.children[index] = node;
    }
  }

  insertAfter(after, node) {
    const index = this.children.indexOf(after);
    if (index !== -1) {
      node.parent = this;
      this.children.splice(index + 1, 0, node);
    }
  }

  removeChild(node) {
    const index = this.children.indexOf(node);
    if (index !== -1) {
      this.children.splice(index, 1);
      this.optimize();
    }
  }

  render() {
    const container = document.createElement('div');
    container.classList.add('split-group', this.orientation);
    container.style.flexGrow = this.flex_grow;
    this.dom_element = container;

    this.children.forEach((child, index) => {
      container.appendChild(child.render());

      if (index < this.children.length - 1) {
        const next = this.children[index + 1];
        const resizer = this.createResizer();

        ResizeController.register(resizer, this.orientation, child, next);

        container.appendChild(resizer);
      }
    });

    return container;
  }

  createResizer() {
    const resizer = document.createElement('div');
    resizer.classList.add('resizer', `${this.orientation}-resizer`);
    return resizer;
  }

  optimize() {
    if (this.children.length === 1) {
      const last_child = this.children[0];
      last_child.flex_grow = this.flex_grow;
      this.replaceSelfWith(last_child);
    } else if (this.children.length === 0) {
      if (this.parent) this.parent.removeChild(this);
    }
  }
}

export class SplitPanel extends SplitNode {
  constructor(content = '', id, flex_grow) {
    super(id, flex_grow);
    this.content = content;
  }

  render() {
    const el = document.createElement('div');
    el.classList.add('panel');
    el.id = this.id;
    el.style.flexGrow = this.flex_grow;
    el.innerHTML = `<div class="panel-content">${this.content}</div>`;
    this.dom_element = el;
    return el;
  }

  split(orientation) {
    const parent = this.parent;

    if (parent && parent.orientation === orientation) {
      const new_panel = new SplitPanel('New Split', crypto.randomUUID(), 1);
      parent.insertAfter(this, new_panel);
      this.getRoot().view.refresh();
      return parent;
    }

    const new_group = new SplitGroup(orientation);
    new_group.flex_grow = this.flex_grow;

    const p1 = new SplitPanel(this.content, `${this.id}-1`, 1);
    const p2 = new SplitPanel('New Split', crypto.randomUUID(), 1);

    new_group.addChild(p1);
    new_group.addChild(p2);

    this.replaceSelfWith(new_group);
    this.getRoot().view.refresh();

    return new_group;
  }

  getRoot(node = this) {
    return node.parent ? this.getRoot(node.parent) : node;
  }
}

export class SplitView {
  constructor(container_id) {
    this.container = document.getElementById(container_id);
    this.root = null;
  }

  setRoot(node) {
    this.root = node;
    this.root.view = this;
    this.refresh();
  }

  refresh() {
    if (!this.container) return;
    this.container.innerHTML = '';
    if (this.root) {
      this.container.appendChild(this.root.render());
    }
  }
}

const ResizeController = {
  is_resizing: false,

  resizers: new Set(),
  active_resizer: null,
  neighbor: null,

  register(resizer, orientation, prev, next) {
    this.resizers.add(resizer);
    resizer._data = { orientation, prev, next };

    resizer.addEventListener('mouseenter', (e) => this.handleHover(e, resizer));
    resizer.addEventListener('mousemove', (e) => this.handleHover(e, resizer));
    resizer.addEventListener('mouseleave', (e) => this.clearHover());
    resizer.addEventListener('mousedown', (e) => this.startResize(e));
  },

  startResize(e) {
    if (this.is_resizing) return;

    this.is_resizing = true;

    const addResize = (resizer) => {
      const is_horiz = resizer._data.orientation === 'horizontal';
      const prev = resizer._data.prev;
      const next = resizer._data.next;

      const prev_rect = prev.dom_element.getBoundingClientRect();
      const next_rect = next.dom_element.getBoundingClientRect();

      const total_size = is_horiz ? prev_rect.width + next_rect.width : prev_rect.height + next_rect.height;
      const total_grow = prev.flex_grow + next.flex_grow;

      const onMouseMove = (mv_e) => {
        const delta = is_horiz ? mv_e.clientX - e.clientX : mv_e.clientY - e.clientY;

        let new_prev_size = (is_horiz ? prev_rect.width : prev_rect.height) + delta;
        let new_next_size = total_size - new_prev_size;

        const min_size = 50;

        if (new_prev_size < min_size) {
          new_prev_size = min_size;
          new_next_size = total_size - min_size;
        } else if (new_next_size < min_size) {
          new_next_size = min_size;
          new_prev_size = total_size - min_size;
        }

        const new_prev_grow = new_prev_size / total_size * total_grow;
        const new_next_grow = total_grow - new_prev_grow;

        prev.flex_grow = new_prev_grow;
        next.flex_grow = new_next_grow;

        prev.updateFlex();
        next.updateFlex();
      };
      const onMouseUp = () => {
        this.is_resizing = false;
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('mouseup', onMouseUp);
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    };

    addResize(this.active_resizer);
    if (this.neighbor) addResize(this.neighbor);
  },

  handleHover(e, resizer) {
    if (this.is_resizing) return;

    this.clearHover();
    this.active_resizer = resizer;

    this.neighbor = this.findNeightbor(resizer, e.clientX, e.clientY);

    resizer.classList.add('active');

    if (this.neighbor) {
      this.neighbor.classList.add('active');
      document.body.style.cursor = 'all-scroll';
    } else {
      const is_horiz = resizer._data.orientation === 'horizontal';
      document.body.style.cursor = is_horiz ? 'w-resize' : 's-resize';
    }
  },

  findNeightbor(resizer, x, y) {
    const threshold = 15;
    for (let other of this.resizers) {
      if (other === resizer) continue;
      const r = other.getBoundingClientRect();
      if (x >= r.left - threshold && x <= r.right + threshold &&
          y >= r.top - threshold && y <= r.bottom + threshold) {
        return other;
      }
    }
    return null;
  },

  clearHover() {
    if (this.is_resizing) return;
    for (const resizer of this.resizers) {
      resizer.classList.remove('active');
      document.body.style = '';
    }
  }
};

Object.seal(ResizeController);

export {ResizeController};