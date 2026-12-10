/* =====================================================================
   ROY — Home, Create and Explore pages (wiring feed ↔ panel)
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.pages.home = function (main) {
  const S = BTF.data.site;
  const { esc } = BTF.util;
  main.innerHTML = `
    <section class="hero">
      <p class="eyebrow">${esc(S.group)} · ${esc(S.course)} · ${esc(S.school)}</p>
      <h1 class="hero__title" tabindex="-1">Behind the Feed</h1>
      <p class="hero__sub">${esc(S.subtitle)}</p>
      <p class="hero__hook">${esc(S.hook)}</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="#/create">Create a post</a>
        <a class="btn btn--lg" href="#/explore">Explore the research</a>
      </div>
      <p class="hero__fine">About one minute. Nothing is posted outside this website, and nothing is saved after you close the tab.</p>
      <figure class="hero__qr">
        <img src="assets/images/qr-site.svg" width="240" height="240"
          alt="QR code that opens this website: syndrogi.github.io/recitation-final">
        <figcaption><strong>Scan to try it on your phone</strong><span>syndrogi.github.io/recitation-final</span></figcaption>
      </figure>
    </section>`;
};

BTF.pages.create = function (main) {
  BTF.components.PostBuilder.render(main);
};

BTF.pages.explore = function (main, arg) {
  const store = BTF.store;
  const s = store.get();
  let selected = arg && BTF.posts.exists(arg) ? arg : s.selectedPostId;
  if (!selected || !BTF.posts.exists(selected)) selected = s.demo ? "demo" : BTF.data.posts[0].id;
  store.set({ selectedPostId: selected });

  main.innerHTML = `
    <h1 class="sr-only" tabindex="-1">Explore: feed and analysis</h1>
    <div class="explore">
      <section class="explore__feed" aria-label="Feed"></section>
      <section class="explore__panel" aria-label="Analysis of the selected post" id="panel"></section>
    </div>`;

  const feedEl = main.querySelector(".explore__feed");
  const panelEl = main.querySelector(".explore__panel");
  const isNarrow = () => window.matchMedia("(max-width: 899px)").matches;

  const renderPanel = () =>
    BTF.components.AnalysisPanel.render(panelEl, {
      postId: store.get().selectedPostId,
      mode: store.get().panelMode,
      onMode(mode) {
        store.set({ panelMode: mode });
        renderPanel();
        panelEl.scrollTop = 0;
        const btn = panelEl.querySelector(`[data-mode="${mode}"]`);
        if (btn) btn.focus();
        if (isNarrow()) BTF.util.scrollToEl(panelEl);
      },
      onBack() {
        const card = feedEl.querySelector(`.post-card[data-post-id="${store.get().selectedPostId}"]`);
        BTF.util.scrollToEl(card, "start");
        if (!card) return;
        const b = card.querySelector(".ig-viewan");
        if (b) b.focus({ preventScroll: true });
      }
    });

  /* Story ring clicked: scroll the feed to that post and make it pop. */
  const showPost = (id) => {
    const card = feedEl.querySelector(`.post-card[data-post-id="${id}"]`);
    if (!card) return;
    BTF.util.scrollToEl(card, "start");
    card.classList.remove("is-popped");
    void card.offsetWidth; /* restart the animation on repeat clicks */
    card.classList.add("is-popped");
    card.addEventListener("animationend", () => card.classList.remove("is-popped"), { once: true });
  };

  const select = (id, { jump = false, mode = null, toPost = false } = {}) => {
    const changed = id !== store.get().selectedPostId;
    store.set({ selectedPostId: id });
    if (mode) store.set({ panelMode: mode });
    else if (changed) store.set({ panelMode: "analysis" });
    history.replaceState(null, "", `#/explore/${id}`);
    BTF.components.Feed.markSelected(feedEl, id);
    renderPanel();
    panelEl.scrollTop = 0;
    if (toPost) return showPost(id);
    if (jump || isNarrow()) {
      BTF.util.scrollToEl(panelEl);
      const h = panelEl.querySelector(".panel__title");
      if (h) h.focus({ preventScroll: true });
    }
  };

  BTF.components.Feed.render(feedEl, {
    selectedId: selected,
    onSelect: (id, opts) => select(id, opts)
  });
  renderPanel();

  /* Presenting: ↓/→ next post, ↑/← previous post. The selected post is
     scrolled into view and its analysis opens beside it. Ignored while
     typing or when a modifier key is held. */
  const onKey = (ev) => {
    if (!document.body.contains(feedEl)) return document.removeEventListener("keydown", onKey);
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (ev.target.closest("input, textarea, select, [contenteditable]")) return;
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[ev.key];
    if (!step) return;
    const ids = BTF.posts.ids();
    const i = ids.indexOf(store.get().selectedPostId);
    const next = ids[Math.min(ids.length - 1, Math.max(0, i + step))];
    ev.preventDefault();
    if (next === store.get().selectedPostId) return;
    select(next);
    const card = feedEl.querySelector(`.post-card[data-post-id="${next}"]`);
    if (card && !isNarrow()) BTF.util.scrollToEl(card, "start");
  };
  document.removeEventListener("keydown", BTF._exploreKeys || (() => {}));
  BTF._exploreKeys = onKey;
  document.addEventListener("keydown", onKey);
};
