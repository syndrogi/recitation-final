/* SHARED — small helpers used by every component. Owner: Roy + Jessica. */
window.BTF = window.BTF || {};
BTF.components = BTF.components || {};
BTF.pages = BTF.pages || {};

BTF.util = (function () {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => map[c]);

  const byId = (list, id) => list.find((x) => x.id === id);
  const topic = (id) => byId(BTF.data.topics, id);
  const source = (id) => byId(BTF.data.sources, id);
  const segment = (id) => byId(BTF.data.interviewSegments, id);
  const course = (id) => byId(BTF.data.courseConnections, id);
  const reading = (id) => byId(BTF.data.courseReadings, id);

  /* Evidence labels: what kind of claim is this? Shown in plain words. */
  const EVIDENCE = {
    choice: "From your activity",
    interview: "Interview summary",
    literature: "Published research",
    interpretation: "Our interpretation",
    course: "Course reading",
    pending: "Being confirmed"
  };
  const evidence = (type) =>
    `<span class="ev ev--${type}">${esc(EVIDENCE[type] || type)}</span>`;

  const topicChip = (id, extra = "") => {
    const t = topic(id);
    return t ? `<span class="lens lens--${id} ${extra}">${esc(t.label)}</span>` : "";
  };

  const timestamps = (seg) =>
    seg.timestampNote ? seg.timestampNote : seg.timestamps.join(", ");

  const ext = (url, label, cls = "") =>
    `<a class="ext ${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}<span class="sr-only"> (opens in a new tab)</span><span aria-hidden="true"> ↗</span></a>`;

  const reducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const scrollToEl = (el, block = "start") => {
    if (!el) return;
    const instant = reducedMotion() || document.hidden;
    el.scrollIntoView({ behavior: instant ? "auto" : "smooth", block });
  };

  return { esc, byId, topic, source, segment, course, reading, evidence, topicChip, timestamps, ext, scrollToEl, reducedMotion };
})();
