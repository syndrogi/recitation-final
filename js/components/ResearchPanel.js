/* =====================================================================
   JESSICA — ResearchPanel
   The "Research" mode of the right panel: every piece of evidence behind
   the selected post, grouped by kind, with original links and limits.
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.components.ResearchPanel = function (a) {
  const { esc, ext } = BTF.util;
  const meta = BTF.data.interviewMeta;

  const interviews = a.interviewSegmentIds
    .map((id) => BTF.components.InterviewExcerpt(BTF.util.segment(id), { compact: false }))
    .join("");
  const sources = a.sourceIds
    .map((id) => BTF.components.SourceCard(BTF.util.source(id), { compact: true }))
    .join("");
  const course = a.courseConnectionIds
    .map((id) => BTF.components.CourseCard(BTF.util.course(id)))
    .join("");

  let original = "";
  if (a.isDemo) {
    original = `<li>This post was made in the activity. It is fictional and was not posted anywhere else.</li>`;
  } else {
    const post = BTF.util.byId(BTF.data.posts, a.postId);
    const rp = post.realPost;
    original = rp.status === "verified"
      ? `<li>${ext(rp.originalUrl, "Original post")} · accessed ${esc(rp.accessedDate)}${rp.publishedDate ? ` · published ${esc(rp.publishedDate)}` : ""}</li>`
      : `<li><strong>Public post example:</strong> not added yet. This case is built from the interview only. We will add a real post only after checking its caption, labels and sponsorship on the original.</li>`;
  }

  return `
    <div class="rp">
      <p class="rp__intro">Everything behind this analysis, sorted by kind of evidence.</p>

      <section class="rp__group" aria-labelledby="rp-iv">
        <h3 id="rp-iv">Interview <span class="count">${a.interviewSegmentIds.length}</span></h3>
        <p class="rp__note">${esc(meta.method)} These are our summaries, not quotes.</p>
        ${interviews}
      </section>

      <section class="rp__group" aria-labelledby="rp-lit">
        <h3 id="rp-lit">Published research <span class="count">${a.sourceIds.length}</span></h3>
        ${sources}
        <p><a href="#/research">All 14 sources →</a></p>
      </section>

      <section class="rp__group" aria-labelledby="rp-course">
        <h3 id="rp-course">Course readings <span class="count">${a.courseConnectionIds.length}</span></h3>
        ${course}
        ${a.visibilityNote ? `<p class="an-note">${esc(BTF.data.visibilityCourseNote)}</p>` : ""}
      </section>

      <section class="rp__group" aria-labelledby="rp-orig">
        <h3 id="rp-orig">Original material</h3>
        <ul class="rp__list">
          ${original}
          <li>${ext(meta.docUrl, "Interview notes (Google Docs)")} — access may be required.</li>
        </ul>
      </section>

      <section class="rp__group" aria-labelledby="rp-scope">
        <h3 id="rp-scope">Scope and limits</h3>
        <ul class="rp__list">${a.limitations.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
      </section>
    </div>`;
};
