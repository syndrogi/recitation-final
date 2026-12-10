/* =====================================================================
   JESSICA — AnalysisPanel
   Right column. Two modes only: Analysis | Research.
   Analysis is kept short on purpose so it can be read aloud in a
   presentation: claim → what we see → what it suggests → interview →
   course link → takeaway. Details live in Research mode.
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
    const saved = BTF.store.get().demo;
    if (!saved) return null;
    /* Older saved posts only had image + caption. */
    const s = Object.assign({ edit: "natural", adPlace: "end", feedback: "keep" }, saved);
    const DA = BTF.data.demoAnalysis;
    const img = DA.image[s.image];
    const edit = DA.edit[s.edit];
    const cap = DA.caption[s.caption];
    const ad = DA.adPlace[s.adPlace];
    const fb = DA.feedback[s.feedback];
    const uniq = (arr) => Array.from(new Set(arr));
    const everyday = s.image !== "polished";
    const personal = s.caption !== "direct";
    const combo = everyday && personal
      ? "Together, your choices make the post look the least like a traditional ad. It is still the result of five decisions."
      : !everyday && !personal
        ? "Together, your choices make the post look clearly like an ad. Being open about it is a design choice too."
        : !everyday
          ? "You paired a product-first photo with a personal caption. Here the words do the work of making the ad feel personal."
          : "You paired an everyday photo with a plain product caption. Here the photo does the work of making the ad feel personal.";
    return {
      isDemo: true,
      postId: "demo",
      topics: uniq(img.topics.concat(edit.topics, cap.topics, ["production"])),
      choice: s,
      img, edit, cap, ad, fb,
      combo,
      /* One interview line per idea, no repeats. */
      research: [img, edit, cap, { interviewId: DA.adPlace.interviewId, research: DA.adPlace.research },
        { interviewId: DA.feedback.interviewId, research: DA.feedback.research }]
        .filter((x, i, arr) => arr.findIndex((y) => y.research === x.research) === i),
      interviewSegmentIds: uniq([img.interviewId, edit.interviewId, cap.interviewId, "q3", "q11", s.caption === "direct" ? "q6" : "q4"]),
      sourceIds: uniq(img.sourceIds.concat(edit.sourceIds, cap.sourceIds)),
      courseConnectionIds: DA.courseConnectionIds,
      takeaway: DA.takeaway,
      limitations: DA.limitations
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
    const fresh = a.isDemo && BTF.store.get().justPublished;
    const kicker = a.isDemo
      ? "Your post · fictional demo"
      : `Case ${BTF.util.byId(BTF.data.posts, postId).number} · ${a.topics.map((t) => BTF.util.topic(t).label).join(" · ")}`;
    const name = a.isDemo ? "What went into your post" : vm.title;

    el.innerHTML = `
      <div class="panel ${fresh ? "is-fresh" : ""}">
        <div class="panel__top">
          <button type="button" class="btn btn--sm btn--mobile-only panel__back" data-back>↑ Back to the post</button>
          <p class="panel__for">${esc(kicker)}</p>
          <h2 class="panel__title" tabindex="-1">${esc(name)}</h2>
          <div class="seg" role="group" aria-label="Panel view">
            <button type="button" class="seg__btn" data-mode="analysis" aria-pressed="${mode === "analysis"}">Analysis</button>
            <button type="button" class="seg__btn" data-mode="research" aria-pressed="${mode === "research"}">Research</button>
          </div>
        </div>
        <div class="panel__body">
          ${mode === "research" ? BTF.components.ResearchPanel(a) : a.isDemo ? this.demoBody(a) : this.caseBody(a)}
        </div>
      </div>`;

    el.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => onMode(b.dataset.mode)));
    el.querySelectorAll("[data-to-research]").forEach((b) => b.addEventListener("click", () => onMode("research")));
    const back = el.querySelector("[data-back]");
    if (back) back.addEventListener("click", onBack);
    if (fresh) BTF.store.set({ justPublished: false });
  },

  sec(title, evType, inner) {
    return `<section class="an-sec">
      <h3 class="an-sec__h">${title} ${evType ? BTF.util.evidence(evType) : ""}</h3>
      ${inner}
    </section>`;
  },

  qRef(id) {
    const g = BTF.util.segment(id);
    return `<a class="qref" href="#/interview/${id}">Q${g.number} · ${BTF.util.esc(BTF.util.timestamps(g))}</a>`;
  },

  course(a) {
    const { esc } = BTF.util;
    const lines = a.courseConnectionIds.map((id) => {
      const c = BTF.util.course(id);
      const r = BTF.util.reading(c.readingId);
      return `<li><strong>${esc(r.author)}</strong>${/confirmed/.test(r.title) ? "" : `, <em>${esc(r.title)}</em>`} — ${esc(c.interpretation.replace(/^Our reading: /, ""))}</li>`;
    }).join("");
    return `<ul class="an-list">${lines}</ul>`;
  },

  tail(a) {
    const { esc } = BTF.util;
    return `
      <p class="an-takeaway">${esc(a.takeaway)}</p>
      <details class="an-limits"><summary>What this can’t tell us</summary>
        <ul>${a.limitations.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></details>
      <p class="an-more"><button type="button" class="btn" data-to-research>See the research →</button></p>`;
  },

  caseBody(a) {
    const { esc } = BTF.util;
    const list = (arr) => `<ul class="an-list">${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    const flow = a.showFlow ? BTF.components.ProcessFlow(BTF.util.segment("q3").flow) : "";
    const iv = Object.keys(a.interviewNotes || {}).map((id) =>
      `<li>${this.qRef(id)} ${esc(a.interviewNotes[id])}</li>`).join("");
    return `
      <p class="an-claim">${esc(a.claim)}</p>
      ${this.sec(esc(a.observedLabel), "interview", list(a.observedDetails) + flow)}
      ${this.sec("What this suggests", "interpretation", a.interpretation.map((x) => `<p>${esc(x)}</p>`).join(""))}
      ${this.sec("More from the interview", "interview", `<ul class="an-list">${iv}</ul>`)}
      ${this.sec("Course link", "course", this.course(a))}
      ${this.tail(a)}`;
  },

  demoBody(a) {
    const { esc } = BTF.util;
    const DA = BTF.data.demoAnalysis;
    return `
      <p class="an-claim">${esc(DA.transition)}</p>
      ${this.sec("What you chose", "choice", `<ul class="an-list an-list--chose">
          <li><span>Photo</span>${esc(a.img.chose)}</li>
          <li><span>Filter</span>${esc(a.edit.chose)}</li>
          <li><span>Caption</span>${esc(a.cap.chose)}</li>
          <li><span>#ad</span>${esc(a.ad.chose)}</li>
          <li><span>Brand</span>${esc(a.fb.chose)}</li>
          <li><span>Label</span>“Paid partnership” stayed on — you couldn’t remove it.</li></ul>`)}
      ${this.sec("What this suggests", "interpretation", `<p>${esc(a.combo)}</p>
          <ul class="an-list">${[a.img, a.edit, a.cap, a.ad, a.fb].map((x) => `<li>${esc(x.suggests)}</li>`).join("")}</ul>`)}
      ${this.sec("From our interview", "interview", `<ul class="an-list">
          ${a.research.map((x) => `<li>${esc(x.research)} ${this.qRef(x.interviewId)}</li>`).join("")}</ul>`)}
      ${this.sec("What the activity skipped", "interview", `<p>${esc(DA.skipped)}</p>${BTF.components.ProcessFlow(BTF.util.segment("q3").flow)}<p>${this.qRef("q3")}</p>`)}
      ${this.sec("Course link", "course", this.course(a))}
      ${this.tail(a)}
      <p class="an-next">Next: compare your post with the cases in the feed. Press ↓ to move.</p>`;
  }
};
