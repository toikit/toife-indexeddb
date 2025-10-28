const d = (u, n) => {
  const i = (e) => new Promise((o, c) => {
    const t = indexedDB.open(u, e);
    t.onupgradeneeded = () => {
      const r = t.result;
      r.objectStoreNames.contains(n) || r.createObjectStore(n);
    }, t.onsuccess = () => o(t.result), t.onerror = () => c(t.error);
  }), a = async () => {
    let e = await i();
    if (!e.objectStoreNames.contains(n)) {
      const o = e.version + 1;
      e.close(), e = await i(o);
    }
    return e;
  };
  return {
    async set(e, o) {
      const c = await a();
      return new Promise((t, r) => {
        const s = c.transaction(n, "readwrite");
        s.objectStore(n).put(o, e), s.oncomplete = () => t(), s.onerror = () => r(s.error);
      });
    },
    async get(e) {
      const o = await a();
      return new Promise((c, t) => {
        const s = o.transaction(n, "readonly").objectStore(n).get(e);
        s.onsuccess = () => c(s.result), s.onerror = () => t(s.error);
      });
    },
    async remove(e) {
      const o = await a();
      return new Promise((c, t) => {
        const r = o.transaction(n, "readwrite");
        r.objectStore(n).delete(e), r.oncomplete = () => c(), r.onerror = () => t(r.error);
      });
    },
    async getAll() {
      const e = await a();
      return new Promise((o, c) => {
        const r = e.transaction(n, "readonly").objectStore(n).getAll();
        r.onsuccess = () => o(r.result), r.onerror = () => c(r.error);
      });
    }
  };
};
export {
  d as useIndexedDB
};
