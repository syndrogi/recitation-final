/* =====================================================================
   ROY — PostBuilder ("Create a post" activity, ~45–60 seconds)
   Two choices + publish. No scores, likes, views or "winners".
   The preview updates as soon as a choice changes.
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.components.PostBuilder = {
  render(el) {
    const { esc } = BTF.util;
    const D = BTF.data.demo;
    const prev = BTF.store.get().demo;
    const draft = { image: prev ? prev.image : null, caption: prev ? prev.caption : null };

    const imageOpt = (key) => {
      const o = D.images[key];
      return `<label class="choice choice--image">
        <input type="radio" name="image" value="${key}" ${draft.image === key ? "checked" : ""}>
        <span class="choice__thumb">${BTF.art.imageOrSvg(o.art, "")}</span>
        <span class="choice__text"><strong>${esc(o.label)}</strong><span>${esc(o.hint)}</span></span>
      </label>`;
    };
    const captionOpt = (key) => {
      const o = D.captions[key];
      return `<label class="choice choice--caption">
        <input type="radio" name="caption" value="${key}" ${draft.caption === key ? "checked" : ""}>
        <span class="choice__text"><strong>${esc(o.label)}</strong><span>${esc(o.hint)}</span>
        <span class="choice__excerpt">“${esc(o.text.slice(0, 64))}…”</span></span>
      </label>`;
    };

    el.innerHTML = `
      <div class="ig-modal-wrap">
      <div class="builder ig-modal">
        <header class="ig-modal__bar">
          <a class="ig-modal__left" href="#/explore">Skip</a>
          <h1 tabindex="-1">Create a sponsored post</h1>
          <button type="submit" form="builder-form" class="ig-modal__right">Publish</button>
        </header>

        <div class="builder__preview" aria-label="Live preview">
          <p class="preview-label" aria-hidden="true">Live preview</p>
          <div data-preview></div>
        </div>

        <form id="builder-form" class="builder__steps" novalidate>
          <div class="builder__intro">
            <p class="eyebrow">Activity · about one minute</p>
            <p class="lede">${esc(D.brief)}</p>
            <div class="brief-card">
              <p class="brief-card__label">The product</p>
              <p><strong>${esc(D.product.brand)} ${esc(D.product.name)}</strong></p>
              <p class="small">${esc(D.product.note)} Nothing is posted outside this website.</p>
            </div>
          </div>
          <fieldset class="step">
            <legend><span class="step__n">Step 1</span> Choose your image</legend>
            <div class="choices choices--image">${imageOpt("polished")}${imageOpt("casual")}</div>
          </fieldset>
          <fieldset class="step">
            <legend><span class="step__n">Step 2</span> Choose your caption</legend>
            <div class="choices">${captionOpt("direct")}${captionOpt("routine")}</div>
          </fieldset>
          <p class="step-note">The “Paid partnership” label stays on in every version.</p>
          <div class="builder__actions">
            <button type="submit" class="btn btn--primary btn--lg" data-publish aria-describedby="publish-status">
              ${prev ? "Update the demo post" : "Publish to the demo feed"}
            </button>
            <p id="publish-status" class="publish-status" role="status" aria-live="polite"></p>
          </div>
          <p class="builder__secondary">
            <a href="#/explore">Skip the activity</a>
            <span aria-hidden="true">·</span>
            <button type="button" class="linklike" data-restart>Start over</button>
          </p>
        </form>
      </div>
      </div>`;

    const preview = el.querySelector("[data-preview]");
    const status = el.querySelector("#publish-status");
    const form = el.querySelector("form");

    const paint = () => {
      preview.innerHTML = BTF.components.PostCard(BTF.posts.view("demo", draft), { preview: true });
      const missing = [];
      if (!draft.image) missing.push("an image");
      if (!draft.caption) missing.push("a caption");
      status.textContent = missing.length ? `Choose ${missing.join(" and ")} to publish.` : "Ready to publish.";
      status.classList.toggle("is-ready", !missing.length);
    };

    form.addEventListener("change", (ev) => {
      if (ev.target.name === "image") draft.image = ev.target.value;
      if (ev.target.name === "caption") draft.caption = ev.target.value;
      paint();
    });

    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      if (!draft.image || !draft.caption) {
        status.textContent = `Please choose ${!draft.image ? "an image" : "a caption"} first.`;
        const first = form.querySelector(`input[name="${!draft.image ? "image" : "caption"}"]`);
        if (first) first.focus();
        return;
      }
      BTF.store.publishDemo(draft.image, draft.caption);
      location.hash = "#/explore/demo";
    });

    el.querySelector("[data-restart]").addEventListener("click", () => {
      BTF.store.resetDemo();
      draft.image = null;
      draft.caption = null;
      form.reset();
      el.querySelector("[data-publish]").textContent = "Publish to the demo feed";
      paint();
      form.querySelector('input[name="image"]').focus();
    });

    paint();
  }
};
