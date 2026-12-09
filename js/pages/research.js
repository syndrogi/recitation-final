/* =====================================================================
   JESSICA — Research page
   All 14 project sources (A–Z), topic filter + search, then course
   readings kept separate, then the primary interview.
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.pages.research = function (main, arg, query) {
  const { esc } = BTF.util;
  const all = BTF.data.sources.slice().sort((a, b) => a.sortKey.localeCompare(b.sortKey));
  const state = { topic: "all", q: "" };

  const chips = [{ id: "all", label: "All" }]
    .concat(BTF.data.topics)
    .concat([{ id: "background", label: "Background" }])
    .map((t) => `<button type="button" class="chip" data-topic="${t.id}" aria-pressed="${t.id === "all"}">${esc(t.label)}</button>`)
    .join("");

  const readings = BTF.data.courseReadings.map((r) => `
    <li class="reading">
      <p><strong>${esc(r.author)}</strong>, ${esc(r.title)}</p>
      <p class="reading__meta">
        ${r.lens ? BTF.util.topicChip(r.lens) : `<span class="lens lens--none">${r.id === "mcluhan" ? "Format" : "Group application"}</span>`}
        ${r.status === "confirm" ? BTF.util.evidence("pending") : `<span class="ev ev--course">Listed in our group research</span>`}
      </p>
    </li>`).join("");

  main.innerHTML = `
    <div class="page">
      <header class="page__head">
        <p class="eyebrow">Research</p>
        <h1 tabindex="-1">Sources</h1>
        <p class="lede">The 14 published sources from our annotated bibliography, in A–Z order by author. Annotations are short summaries written by our group.</p>
      </header>

      <div class="filters" role="search">
        <div class="filters__chips" role="group" aria-label="Filter by lens">${chips}</div>
        <label class="filters__search">
          <span class="sr-only">Search sources</span>
          <input type="search" placeholder="Search author, title or idea" autocomplete="off">
        </label>
      </div>
      <p class="filters__count" role="status" aria-live="polite"></p>
      <div class="source-list"></div>

      <section class="page__section" aria-labelledby="course-h">
        <h2 id="course-h">Course readings</h2>
        <p>These are readings from Introduction to Design Studies. We keep them apart from the project sources above. Each connection is our group’s application, not the author’s claim about influencers.</p>
        <ul class="readings">${readings}</ul>
        <p class="small">${esc(BTF.data.visibilityCourseNote)}</p>
        <div class="course-grid">
          ${BTF.data.courseConnections.map((c) => BTF.components.CourseCard(c)).join("")}
        </div>
      </section>

      <section class="page__section" aria-labelledby="primary-h">
        <h2 id="primary-h">Primary research</h2>
        <p>${esc(BTF.data.interviewSourceNote)} <a href="#/interview">Read the interview summaries →</a></p>
      </section>
    </div>`;

  const listEl = main.querySelector(".source-list");
  const countEl = main.querySelector(".filters__count");

  const draw = () => {
    const q = state.q.trim().toLowerCase();
    const shown = all.filter((s) => {
      const topicOk =
        state.topic === "all" ||
        (state.topic === "background" ? s.topics.length === 0 : s.topics.includes(state.topic));
      const text = (s.citation + " " + s.annotation + " " + s.howWeUseIt).toLowerCase();
      return topicOk && (!q || text.includes(q));
    });
    listEl.innerHTML = shown.length
      ? shown.map((s) => BTF.components.SourceCard(s)).join("")
      : `<p class="empty">No sources match. Try another word or choose “All”.</p>`;
    countEl.textContent = `Showing ${shown.length} of ${all.length} sources`;
  };

  main.querySelectorAll("[data-topic]").forEach((b) =>
    b.addEventListener("click", () => {
      state.topic = b.dataset.topic;
      main.querySelectorAll("[data-topic]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      draw();
    })
  );
  main.querySelector('input[type="search"]').addEventListener("input", (e) => {
    state.q = e.target.value;
    draw();
  });

  draw();

  /* Deep link from the panel: #/research?src=khamis-2017 */
  if (query && query.src) {
    const el = main.querySelector(`#src-${CSS.escape(query.src)}`);
    if (el) {
      el.classList.add("flash");
      setTimeout(() => el.scrollIntoView({ block: "center" }), 0);
    }
  }
};
