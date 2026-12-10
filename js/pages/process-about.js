/* =====================================================================
   SHARED — Process and About pages, plus DocCard (lazy Google embeds)
   ===================================================================== */
window.BTF = window.BTF || {};

/* Link card + optional embed that loads only after a click. */
BTF.components.DocCard = function (doc) {
  const { esc, ext } = BTF.util;
  const access = doc.access === "open"
    ? `<span class="doc__access">Viewable with the link</span>`
    : `<span class="doc__access doc__access--locked">Access may be required</span>`;
  return `<article class="doc" id="${esc(doc.id)}">
    <p class="doc__kind">${esc(doc.kind)} ${access}</p>
    <h3 class="doc__title">${esc(doc.title)}</h3>
    <p class="doc__role">${esc(doc.role)}</p>
    <p class="doc__actions">
      ${ext(doc.url, "Open original")}
      ${doc.embed ? `<button type="button" class="btn btn--ghost btn--sm" data-embed="${esc(doc.id)}" aria-expanded="false">Show preview</button>` : ""}
    </p>
    <div class="doc__embed" hidden></div>
  </article>`;
};

BTF.components.wireDocCards = function (root) {
  root.querySelectorAll("[data-embed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const doc = BTF.util.byId(BTF.data.documents, btn.dataset.embed);
      const box = btn.closest(".doc").querySelector(".doc__embed");
      const open = btn.getAttribute("aria-expanded") === "true";
      if (open) {
        box.hidden = true;
        box.innerHTML = "";
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Show preview";
        return;
      }
      box.hidden = false;
      box.innerHTML = `
        <iframe src="${BTF.util.esc(doc.embed)}" title="Preview: ${BTF.util.esc(doc.title)}" loading="lazy"
          referrerpolicy="no-referrer" allowfullscreen></iframe>
        <p class="doc__fallback">If the preview stays blank or asks you to sign in, use “Open original”. Google may block previews for some files.</p>`;
      btn.setAttribute("aria-expanded", "true");
      btn.textContent = "Hide preview";
    });
  });
};

BTF.pages.process = function (main) {
  const { esc } = BTF.util;
  const statusLabel = { done: "Done", "in-progress": "In progress", planned: "Planned — not done yet" };
  const steps = BTF.data.processSteps.map((s, i) => {
    const docs = s.docIds.map((id) => {
      const d = BTF.util.byId(BTF.data.documents, id);
      return `<a href="#/process" data-doc="${id}">${esc(d.title)}</a>`;
    }).join(" · ");
    return `<li class="pstep pstep--${s.status}">
      <span class="pstep__n" aria-hidden="true">${i + 1}</span>
      <div>
        <h3>${esc(s.label)} <span class="pstep__status">${statusLabel[s.status]}</span></h3>
        <p>${esc(s.text)}</p>
        ${docs ? `<p class="pstep__docs">Source: ${docs}</p>` : ""}
      </div>
    </li>`;
  }).join("");

  main.innerHTML = `
    <div class="page">
      <header class="page__head">
        <p class="eyebrow">Process</p>
        <h1 tabindex="-1">How we got here</h1>
        <p class="lede">From a broad question to one interview, and from a slide deck to this website. We only list steps that happened — planned steps are marked.</p>
      </header>
      <ol class="psteps">${steps}</ol>
      <section class="page__section" aria-labelledby="docs-h">
        <h2 id="docs-h">Original documents</h2>
        <p>The main ideas of this site are written out here, so you do not need these files to follow it. Previews load only when you ask for them.</p>
        <div class="docs">${BTF.data.documents.map(BTF.components.DocCard).join("")}</div>
      </section>
    </div>`;

  BTF.components.wireDocCards(main);
  main.querySelectorAll("[data-doc]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const el = main.querySelector(`#${a.dataset.doc}`);
      BTF.util.scrollToEl(el, "center");
      el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    })
  );
};

BTF.pages.about = function (main) {
  const { esc } = BTF.util;
  const S = BTF.data.site;
  const T = BTF.data.team;
  const findings = BTF.data.findings.map((f) => `
    <li class="finding"><h3>${esc(f.title)}</h3><p>${esc(f.text)}</p><p class="finding__ev">${esc(f.evidence)}</p></li>`).join("");

  main.innerHTML = `
    <div class="page page--about">
      <header class="page__head">
        <p class="eyebrow">About</p>
        <h1 tabindex="-1">What we found</h1>
        <p class="lede">${esc(S.plainArgument)}</p>
      </header>

      <section class="page__section argument" aria-labelledby="arg-h">
        <h2 id="arg-h">Our argument</h2>
        <blockquote class="argument__text"><p>${esc(S.argument)}</p></blockquote>
        <dl class="qpair">
          <div><dt>We started with</dt><dd>${esc(S.originalQuestion)}</dd></div>
          <div><dt>We narrowed it to</dt><dd>${esc(S.focusedQuestion)}</dd></div>
        </dl>
      </section>

      <section class="page__section" aria-labelledby="find-h">
        <h2 id="find-h">Key findings</h2>
        <ol class="findings">${findings}</ol>
      </section>

      <section class="page__section" aria-labelledby="why-h">
        <h2 id="why-h">Why a website?</h2>
        <p>Marshall McLuhan wrote, “The medium is the message.” People meet influencer ads while scrolling a feed. So this site starts with a feed — and then asks you to stop. The post stays on one side while the work behind it opens on the other. Using the site this way is part of our argument: look behind the post.</p>
        <p>The short activity at the start makes the same point from the inside. Even a quick, casual-looking post is made of choices.</p>
      </section>

      <section class="page__section" aria-labelledby="method-h">
        <h2 id="method-h">Method and limits</h2>
        <ul class="plain-list">
          <li><strong>One interview.</strong> We interviewed one creator, Lynn Kim. We did not run a survey. Her experience comes from Korean student-life and beauty content and cannot stand for every creator or platform.</li>
          <li><strong>Summaries, not quotes.</strong> Interview content is summarized by us. We will publish direct quotes only with her approval.</li>
          <li><strong>No audience data.</strong> We did not measure viewer trust, views or sales. Nothing on this site predicts likes or success.</li>
          <li><strong>No algorithm claims.</strong> When Lynn describes what seemed to work on the platform, we report it as her observation.</li>
          <li><strong>Cases are interview-based for now.</strong> The three cases come from the interview. Public example posts will be added only after we check them against the original.</li>
          <li><strong>Fictional demo.</strong> The brand “Lull,” its serum and its images are made up and drawn as illustrations.</li>
        </ul>
      </section>

      <section class="page__section" aria-labelledby="team-h">
        <h2 id="team-h">Team</h2>
        <p>${esc(S.group)}: ${T.members.map(esc).join(", ")}.</p>
        <p>${esc(S.course)}, ${esc(S.school)}. Instructor: ${esc(S.instructor)}.</p>
        <dl class="roles">${T.confirmedRoles.map((r) => `<div><dt>${esc(r.who)}</dt><dd>${esc(r.role)}</dd></div>`).join("")}</dl>
        <p class="small">${esc(T.pendingNote)}</p>
        <p class="small">Interviewee: Lynn Kim. Interviewed by Jessica Lee. Thank you for sharing your experience with us.</p>
      </section>

      <section class="page__section" aria-labelledby="ai-h">
        <h2 id="ai-h">Use of AI</h2>
        <ul class="plain-list">
          <li>The code and first-draft text of this website were made with help from an AI coding assistant (Claude), working from our group’s research documents. The team is responsible for checking and revising it.</li>
          <li>The concept image in our project plan slides was AI-made. It was a preview only, and the person shown in it is not Lynn Kim.</li>
          <li>The demo product images on this site are simple drawn illustrations, not photos and not AI images of real people.</li>
        </ul>
      </section>
    </div>`;
};
