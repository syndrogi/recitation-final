/* SHARED STATE — the one place feed and panel agree on.
   selectedPostId : which post the analysis panel shows ("demo" or a case id)
   panelMode      : "analysis" | "research"
   demo           : the visitor's published post { image, edit, caption, adPlace, feedback, publishedAt }
   The demo post lives only in this browser tab (sessionStorage). */
window.BTF = window.BTF || {};

BTF.store = (function () {
  const KEY = "btf-demo-post-v2";
  const read = () => {
    try { return JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { return null; }
  };
  const write = (v) => {
    try {
      if (v) sessionStorage.setItem(KEY, JSON.stringify(v));
      else sessionStorage.removeItem(KEY);
    } catch (e) { /* storage blocked: keep in memory only */ }
  };

  const state = {
    selectedPostId: null,
    panelMode: "analysis",
    demo: read(),
    justPublished: false
  };
  const listeners = new Set();

  return {
    get: () => state,
    set(patch) {
      Object.assign(state, patch);
      listeners.forEach((fn) => fn(state));
    },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    publishDemo(choice) {
      state.demo = Object.assign({}, choice, { publishedAt: new Date().toISOString() });
      state.selectedPostId = "demo";
      state.panelMode = "analysis";
      state.justPublished = true;
      write(state.demo);
    },
    resetDemo() {
      state.demo = null;
      if (state.selectedPostId === "demo") state.selectedPostId = null;
      write(null);
    }
  };
})();
