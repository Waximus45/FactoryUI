class GlbPaths {
  paths : Map<string, string> = new Map;

  set(id : string, path : string) : void { this.paths.set(id, path); }
  get(id : string) : string { return this.paths.get(id) || '.'; }
}

interface GlbStore extends Object {
  paths : GlbPaths
}

const store : GlbStore = {
  paths: new GlbPaths
};

Object.seal(store);

export default store;