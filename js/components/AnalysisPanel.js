/* =====================================================================
   JESSICA — AnalysisPanel
   Right column. Shows the selected post's analysis or research.
   Two modes only: Analysis | Research. The five lenses are tags that
   jump to the sections where they apply — they are not extra tabs.
   ===================================================================== */
window.BTF = window.BTF || {};

/* Turns stored data into one shape for both the demo and the cases. */
BTF.analysis = {
  forPost(id) {
    if (id === "demo") return this.demo();
    const a = BTF.data.analyses.find((x) => x.postId === id);
    return a ? Object.assign({ isDemo: false }, a) : null;
  },

  demo() {
    const s = BTF.store.get().demo;
    if (!s) return null;
    const DA = BTF.data.demoAnalysis;
    const img = DA.image[s.image];
    const cap = DA.caption[s.caption];
    const uniq = (arr) => Array.from(new Set(arr));
    const combos = {
      "casual+routine": "Together, your choices make the post look the least like a traditional ad. It is still the result of two decisions.",
      "polished+direct": "Together, your choices make the post look clearly like an ad. Being open about it is a design choice too.",
      "polished+routine": "You paired a product-first image with a personal story. Here the caption does the work of making the ad feel personal.",
      "casual+direct": "You paired an everyday scene with a plain product caption. Here the picture does the work of making the ad feel personal."
    };
    const choiceTopics = uniq(img.topics.concat(cap.topics));
    const interviewIds = uniq([img.interviewId, cap.interviewId, "q3", s.caption === "direct" ? "q6" : "q11"]);
    return {
      isDemo: true,
      postId: "demo",
      topics: uniq(choiceTopics.concat(["production"])),
      choice: s,
      img, cap,
      combo: combos[`${s.image}+${s.caption}`],
      interviewSegmentIds: interviewIds,
      sourceIds: uniq(img.sourceIds.concat(cap.sourceIds)),
      courseConnectionIds: DA.courseConnectionIds,
      takeaway: DA.takeaway,
      limitations: DA.limitations,
      sectionTopics: {
        observed: [],
        interpretation: choiceTopics,
        interview: uniq(choiceTopics.concat(["production"])),
        course: ["production"]
      }
    };
  }
};

BTF.components.AnalysisPanel = {
  render(el, { postId, mode, onMode, onBack }) {
    const { esc } = BTF.util;
    const a = BTF.analysis.forPost(postId);
    const vm = BTF.posts.view(postId);
    if (!a || !vm) {
      el.innerHTML = `<div class="panel-empty"><p>Select a post in the feed to see its analysis.</p></div>`;
      return;
    }
    const isDemo = a.isDemo;
    const s = BTF.store.get();
    const fresh = isDemo && s.justPublished;

    const name = isDemo ? "Your demo post" : `Case ${BTF.util.byId(BTF.data.posts, postId).number} — ${vm.title}`;

    el.innerHTML = `
      <div class="panel ${fresh ? "is-fresh" : ""}">
        <div class="panel__top">
          <button type="button" class="btn btn--ghost btn--mobile-only panel__back" data-back>↑ Back to the post</button>
          <p class="panel__for">Inspecting post</p>
          <h2 class="panel__title" tabindex="-1">${esc(name)}</h2>
          <div class="seg" role="group" aria-label="Panel view">
            <button type="button" class="seg__btn" data-mode="analysis" aria-pressed="${mode === "analysis"}">Analysis</button>
            <button type="button" class="seg__btn" data-mode="research" aria-pressed="${mode === "research"}">Research</button>
          </div>
          ${this.lensRow(a, mode)}
        </div>
        <div class="panel__body">
          ${mode === "research" ? BTF.components.ResearchPanel(a) : isDemo ? this.demoBody(a, fresh) : this.caseBody(a)}
        </div>
      </div>`;

    el.querySelectorAll("[data-mode]").forEach((b) =>
      b.addEventListener("click", () => onMode(b.dataset.mode))
    );
    const back = el.querySelector("[data-back]");
    if (back) back.addEventListener("click", onBack);
    el.querySelectorAll("[data-lens]").forEach((b) =>
      b.addEventListener("click", () => {
        const target = el.querySelector(`[data-topics~="${b.dataset.lens}"]`);
        if (target) {
          BTF.util.scrollToEl(target);
          target.classList.remove("flash");
          void target.offsetWidth;
          target.classList.add("flash");
        }
      })
    );
    const toResearch = el.querySelector("[data-to-research]");
    if (toResearch) toResearch.addEventListener("click", () => onMode("research"));
    if (fresh) BTF.store.set({ justPublished: false });
  },

  lensRow(a, mode) {
    if (mode !== "analysis") return "";
    const btns = BTF.data.topics.map((t) => {
      const on = a.topics.includes(t.id);
      return on
        ? `<button type="button" class="lens lens--${t.id} lens--btn" data-lens="${t.id}" title="${BTF.util.esc(t.question)}">${t.label}</button>`
        : `<span class="lens lens--off" aria-hidden="true">${t.label}</span>`;
    }).join("");
    return `<div class="lens-row"><span class="lens-row__label" id="lens-label">Lenses in this post</span>
      <div class="lens-row__list" role="group" aria-labelledby="lens-label">${btns}</div></div>`;
  },

  section(n, key, title, evType, inner, a) {
    const topics = (a.sectionTopics && a.sectionTopics[key]) || [];
    return `<section class="an-sec" data-topics="${topics.join(" ")}" aria-labelledby="an-${key}">
      <header class="an-sec__head">
        <span class="an-sec__n" aria-hidden="true">${n}</span>
        <h3 id="an-${key}">${title}</h3>
        ${evType ? BTF.util.evidence(evType) : ""}
      </header>
      ${inner}
    </section>`;
  },

  interviewBlock(a, notes = {}) {
    return a.interviewSegmentIds.map((id) => {
      const seg = BTF.util.segment(id);
      return BTF.components.InterviewExcerpt(seg, { note: notes[id], compact: true });
    }).join("");
  },

  courseBlock(a) {
    let html = a.courseConnectionIds.map((id) => BTF.components.CourseCard(BTF.util.course(id))).join("");
    if (a.visibilityNote) {
      html += `<p class="an-note"><strong>Visibility:</strong> ${BTF.util.esc(BTF.data.visibilityCourseNote)}</p>`;
    }
    return html;
  },

  sourceLine(ids) {
    const { esc } = BTF.util;
    return `<p class="an-sources"><span>Related research:</span> ${ids.map((id) => {
      const s = BTF.util.source(id);
      return `<a href="#/research?src=${esc(id)}">${esc(s.short)}</a>`;
    }).join(", ")}</p>`;
  },

  caseBody(a) {
    const { esc } = BTF.util;
    const list = (arr) => `<ul class="an-list">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const paras = (arr) => arr.map((x) => `<p>${esc(x)}</p>`).join("");
    const flow = a.showFlow ? BTF.components.ProcessFlow(BTF.util.segment("q3").flow) : "";
    return `
      <p class="an-claim">${esc(a.claim)}</p>
      ${this.section(1, "observed", esc(a.observedLabel), "interview", list(a.observedDetails) + flow, a)}
      ${this.section(2, "interpretation", "What this suggests", "interpretation", paras(a.interpretation) + this.sourceLine(a.sourceIds), a)}
      ${this.section(3, "interview", "Interview connection", "interview",
        `<p class="an-lead">Other parts of the interview that connect to this case:</p>` +
        this.interviewBlock({ interviewSegmentIds: Object.keys(a.interviewNotes || {}) }, a.interviewNotes), a)}
      ${this.section(4, "course", "Course connection", null, this.courseBlock(a), a)}
      ${this.section(5, "takeaway", "Key takeaway", null, `<p class="an-takeaway">${esc(a.takeaway)}</p>`, a)}
      ${this.limits(a)}
      <p class="an-more"><button type="button" class="btn btn--ghost" data-to-research>View research for this case →</button></p>`;
  },

  demoBody(a, fresh) {
    const { esc } = BTF.util;
    const DA = BTF.data.demoAnalysis;
    const seg = (id) => BTF.util.segment(id);
    const ivLink = (id) => {
      const g = seg(id);
      return `<a class="iv-ref" href="#/interview/${esc(id)}">Interview Q${g.number} · ${esc(BTF.util.timestamps(g))}</a>`;
    };
    return `
      <div class="transition" role="status">
        <p class="transition__text">${esc(DA.transition)}</p>
      </div>

      ${this.section(1, "observed", "What you chose", "choice", `
        <ul class="chose">
          <li><span class="chose__k">Image</span> ${esc(a.img.chose)}</li>
          <li><span class="chose__k">Caption</span> ${esc(a.cap.chose)}</li>
          <li><span class="chose__k">Label</span> ${esc(DA.disclosure)}</li>
        </ul>`, a)}

      ${this.section(2, "interpretation", "What this suggests", "interpretation", `
        <p>${esc(a.img.suggests)}</p>
        <p>${esc(a.cap.suggests)}</p>
        <p class="an-combo">${esc(a.combo)}</p>`, a)}

      ${this.section(3, "interview", "Interview connection", "interview", `
        <div class="link-block">
          <p class="link-block__for">Your image choice</p>
          <p>${esc(a.img.research)}</p>
          <p class="link-block__refs">${ivLink(a.img.interviewId)}</p>
          ${this.sourceLine(a.img.sourceIds)}
        </div>
        <div class="link-block">
          <p class="link-block__for">Your caption choice</p>
          <p>${esc(a.cap.research)}</p>
          <p class="link-block__refs">${ivLink(a.cap.interviewId)}</p>
          ${this.sourceLine(a.cap.sourceIds)}
        </div>
        <div class="link-block link-block--skipped">
          <p class="link-block__for">What the activity skipped</p>
          <p>${esc(DA.skipped)}</p>
          ${BTF.components.ProcessFlow(seg("q3").flow)}
          <p class="link-block__refs">${ivLink("q3")}</p>
        </div>
        <p><button type="button" class="btn btn--ghost" data-to-research>View research →</button></p>`, a)}

      ${this.section(4, "course", "Course connection", null, this.courseBlock(a), a)}
      ${this.section(5, "takeaway", "Key takeaway", null, `<p class="an-takeaway">${esc(a.takeaway)}</p>`, a)}
      ${this.limits(a)}
      <p class="an-next">Next: compare your post with the three research cases in the feed.</p>`;
  },

  limits(a) {
    const { esc } = BTF.util;
    return `<aside class="an-limits" aria-label="Limits of this evidence">
      <p class="an-limits__title">What this can’t tell us</p>
      <ul>${a.limitations.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
    </aside>`;
  }
};
