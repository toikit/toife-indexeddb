const i = (a, n) => ({
  async open() {
    return new Promise((o, s) => {
      const e = indexedDB.open(a, 1);
      e.onupgradeneeded = () => {
        const t = e.result;
        t.objectStoreNames.contains(n) || t.createObjectStore(n);
      }, e.onsuccess = () => o(e.result), e.onerror = () => s(e.error);
    });
  },
  async set(o, s) {
    const e = await this.open();
    return new Promise((t, c) => {
      const r = e.transaction(n, "readwrite");
      r.objectStore(n).put(s, o), r.oncomplete = () => t(), r.onerror = () => c(r.error);
    });
  },
  async get(o) {
    const s = await this.open();
    return new Promise((e, t) => {
      const r = s.transaction(n, "readonly").objectStore(n).get(o);
      r.onsuccess = () => e(r.result), r.onerror = () => t(r.error);
    });
  }
});
export {
  i as useIndexedDB
};
