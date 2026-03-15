class Panel {
  constructor(base = null) {
    if (base === null) {
      this.panel = document.createElement('div');
    } else {
      this.panel = base;
    }
    this.panel.classList.add('panel');
  }

  makeVert() {
    this.panel.classList.remove('horizontal');
    this.panel.classList.add('vertical');
  }
  makeHoriz() {
    this.panel.classList.remove('vertical');
    this.panel.classList.add('horizontal');
  }

  insertBefore(panel, child = null) {
    this.panel.insertBefore(panel.panel, child);
  }
}

const parent_panel = new Panel(document.querySelector('.panel-container'));
parent_panel.makeVert();

[
  new Panel(),
  new Panel(),
  new Panel(),
  new Panel(),
].forEach(pan => {
    pan.makeHoriz();
    parent_panel.insertBefore(pan);
    [
      new Panel(),
      new Panel(),
      new Panel(),
      new Panel(),
    ].forEach(pn => pan.insertBefore(pn));
  }
);