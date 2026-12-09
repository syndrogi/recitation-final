/* =====================================================================
   JESSICA — Interview page (Lynn Kim, Q1–Q12)
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.pages.interview = function (main, arg) {
  const { esc, ext, topicChip, timestamps } = BTF.util;
  const M = BTF.data.interviewMeta;
  const segs = BTF.data.interviewSegments;

  const toc = segs.map((s) => `
    <li><a href="#/interview/${s.id}" data-jump="${s.id}"><span class="toc__q">Q${s.number}</span>
      <span class="toc__t">${esc(s.title)}</span><span class="toc__time">${esc(timestamps(s))}</span></a></li>`).join("");

  const body = segs.map((s) => {
    const cases = s.caseIds.filter((c) => c !== "demo").map((c) => {
      const p = BTF.util.byId(BTF.data.posts, c);
      return `<a href="#/explore/${c}">Case ${p.number}</a>`;
    });
    if (s.caseIds.includes("demo")) cases.push(`<a href="#/create">the Create-a-post activity</a>`);
    return `<div class="iv-wrap">
      ${BTF.components.InterviewExcerpt(s)}
      <p class="iv-wrap__meta">${s.topics.map((t) => topicChip(t)).join("")}
        ${cases.length ? `<span>Used in ${cases.join(", ")}</span>` : ""}</p>
    </div>`;
  }).join("");

  main.innerHTML = `
    <div class="page page--interview">
      <header class="page__head">
        <p class="eyebrow">Interview</p>
        <h1 tabindex="-1">Lynn Kim</h1>
        <p class="lede">${esc(M.intro)}</p>
        <div class="notice">
          <p><strong>How to read this page.</strong> ${esc(M.method)} Each entry is <em>our summary</em> of her answer, with timestamps from our notes. ${esc(M.consentNote)}</p>
          <p>Her account is one person’s experience. We use it to compare and to ask better questions — not as a rule for every creator.</p>
          <p>${ext(M.docUrl, "Original interview notes (Google Docs)")} — access may be required.</p>
        </div>
      </header>
      <div class="iv-layout">
        <nav class="toc" aria-label="Interview questions"><p class="toc__title">12 questions</p><ol>${toc}</ol></nav>
        <div class="iv-list">${body}</div>
      </div>
    </div>`;

  const jump = (id, instant) => {
    const el = main.querySelector(`#iv-${id}`);
    if (!el) return;
    if (instant) el.scrollIntoView({ block: "start" });
    else BTF.util.scrollToEl(el, "start");
    el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
  };
  main.querySelectorAll("[data-jump]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      history.replaceState(null, "", `#/interview/${a.dataset.jump}`);
      jump(a.dataset.jump);
    })
  );
  if (arg) setTimeout(() => jump(arg, true), 0);
};
