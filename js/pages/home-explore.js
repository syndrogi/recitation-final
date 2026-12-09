/* =====================================================================
   ROY — Home, Create and Explore pages (wiring feed ↔ panel)
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.pages.home = function (main) {
  const S = BTF.data.site;
  const { esc } = BTF.util;
  /* Generic phrases from sponsored feeds — no brands, no numbers. */
  const phrases = ["#ad", "paid partnership", "link in bio", "use my code", "gifted", "#morningroutine",
    "GRWM", "honest review", "PR unboxing", "not sponsored?", "swipe for more", "keep scrolling"];
  const row = phrases.map((p) => `<span>${esc(p)}</span>`).join("");
  main.innerHTML = `
    <section class="hero">
      <div class="ticker" aria-hidden="true"><div class="ticker__track">${row}${row}</div></div>
      <p class="eyebrow">${esc(S.group)} · ${esc(S.course)} · ${esc(S.school)}</p>
      <h1 class="hero__title glitch" tabindex="-1">Behind <br>the Feed</h1>
      <p class="hero__sub">${esc(S.subtitle)}</p>
      <p class="hero__hook">${esc(S.hook)}</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="#/create">Create a post</a>
        <a class="btn btn--line btn--lg" href="#/explore">Explore the research</a>
      </div>
      <p class="hero__clock"><span class="hero__rec" aria-hidden="true"></span>you’ve been here <span data-clock>00:00</span><span class="hero__q"> — still scrolling?</span></p>
      <p class="hero__fine">About one minute. Nothing is posted outside this website, and nothing is saved after you close the tab.</p>
    </section>`;

  /* Real session time on this page (not a metric about anyone else). */
  const t0 = BTF._sessionStart || (BTF._sessionStart = Date.now());
  const clock = main.querySelector("[data-clock]");
  clearInterval(BTF._clockTimer);
  const tick = () => {
    if (!document.body.contains(clock)) return clearInterval(BTF._clockTimer);
    const s = Math.floor((Date.now() - t0) / 1000);
    clock.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  };
  tick();
  BTF._clockTimer = setInterval(tick, 1000);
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

  const select = (id, { jump = false, mode = null } = {}) => {
    const changed = id !== store.get().selectedPostId;
    store.set({ selectedPostId: id });
    if (mode) store.set({ panelMode: mode });
    else if (changed) store.set({ panelMode: "analysis" });
    history.replaceState(null, "", `#/explore/${id}`);
    BTF.components.Feed.markSelected(feedEl, id);
    renderPanel();
    panelEl.scrollTop = 0;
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
};
