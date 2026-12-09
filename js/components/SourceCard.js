/* =====================================================================
   JESSICA — SourceCard, InterviewExcerpt, CourseCard
   Small building blocks for the Research panel and the Research /
   Interview pages. Each one shows what KIND of evidence it is.
   ===================================================================== */
window.BTF = window.BTF || {};

/* Published research (project literature). compact = panel version. */
BTF.components.SourceCard = function (src, { compact = false } = {}) {
  const { esc, ext, topicChip, evidence } = BTF.util;
  const cases = src.caseIds
    .filter((id) => id !== "demo")
    .map((id) => {
      const p = BTF.util.byId(BTF.data.posts, id);
      return p ? `<a href="#/explore/${esc(id)}">Case ${esc(p.number)}</a>` : "";
    })
    .join(", ");
  return `<article class="source-card ${compact ? "is-compact" : ""}" id="src-${esc(src.id)}">
    <p class="source-card__meta">${evidence("literature")} <span>${esc(src.kind)}</span>
      ${src.roysFinalFour && !compact ? `<span class="tagline">Roy’s final four</span>` : ""}</p>
    <p class="source-card__cite">${esc(src.citation)}</p>
    <p class="source-card__note">${esc(src.annotation)}</p>
    <p class="source-card__use"><strong>How we use it:</strong> ${esc(src.howWeUseIt)}</p>
    ${src.needsCheck ? `<p class="source-card__check">We only summarize this source’s topic. Its detailed results are not reported here.</p>` : ""}
    <p class="source-card__foot">
      ${src.topics.map((t) => topicChip(t)).join("") || `<span class="lens lens--none">Background</span>`}
      ${!compact && cases ? `<span class="source-card__cases">Used in ${cases}</span>` : ""}
      ${ext(src.url, src.url.includes("doi.org") ? "DOI" : "Publisher page")}
    </p>
  </article>`;
};

/* One interview segment. Always labelled as a summary, never quoted. */
BTF.components.InterviewExcerpt = function (seg, { note = "", compact = false } = {}) {
  const { esc, evidence, timestamps } = BTF.util;
  const flow = seg.flow && !compact
    ? BTF.components.ProcessFlow(seg.flow)
    : "";
  return `<article class="iv ${compact ? "is-compact" : ""}" id="iv-${esc(seg.id)}">
    <header class="iv__head">
      <span class="iv__q">Q${seg.number}</span>
      <span class="iv__time"><span class="sr-only">Timestamp: </span>${esc(timestamps(seg))}</span>
      ${evidence("interview")}
    </header>
    <h4 class="iv__title">${esc(seg.title)}</h4>
    <p class="iv__summary">${esc(note || seg.summary)}</p>
    ${flow}
    ${seg.limits && !compact ? `<p class="iv__limits"><strong>Limits:</strong> ${esc(seg.limits)}</p>` : ""}
    ${compact ? `<a class="iv__more" href="#/interview/${esc(seg.id)}">Q${seg.number} in the interview →</a>` : ""}
  </article>`;
};

/* Course reading connection: course idea → case → our reading. */
BTF.components.CourseCard = function (cc) {
  const { esc, evidence } = BTF.util;
  const r = BTF.util.reading(cc.readingId);
  return `<article class="course-card ${cc.pending ? "is-pending" : ""}">
    <p class="course-card__meta">${evidence("course")} ${cc.pending || r.status === "confirm" ? evidence("pending") : ""}</p>
    <p class="course-card__reading"><strong>${esc(r.author)}</strong>, ${esc(r.title)}</p>
    <dl class="course-card__chain">
      <div><dt>Course idea</dt><dd>${esc(cc.idea)}</dd></div>
      <div><dt>In this case</dt><dd>${esc(cc.observation)}</dd></div>
      <div><dt>Our reading</dt><dd>${esc(cc.interpretation)}</dd></div>
    </dl>
    <p class="course-card__note">${esc(cc.note)}</p>
  </article>`;
};

/* Brief → … → Post, from Interview Q3. */
BTF.components.ProcessFlow = function (steps) {
  const { esc } = BTF.util;
  return `<ol class="flow" aria-label="Lynn Kim’s process for a sponsored post (Interview Q3)">
    ${steps.map((s, i) => `<li class="flow__step"><span class="flow__n" aria-hidden="true">${i + 1}</span>${esc(s)}</li>`).join("")}
  </ol>`;
};
