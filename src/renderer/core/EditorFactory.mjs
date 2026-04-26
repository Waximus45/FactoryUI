export default class EditorFactory {
  static #registry = new Map();

  static register(type, constructor) {
    this.#registry.set(type, constructor);
  }

  static create(type, options = {}) {
    const cnctr = this.#registry.get(type);
    if (!cnctr) throw new Error(`Unknown editor type: ${type}`);
    return new cnctr(options);
  }
};
