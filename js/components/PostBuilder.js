/* =====================================================================
   ROY — PostBuilder ("Create a post" activity, about one minute)
   Three short screens, like a real posting flow:
     1 Brief   — the (fictional) message from the agency
     2 Photo   — choose one of two photos
     3 Caption — choose one of two captions, see the locked
                 "Paid partnership" label and the product tag, then Share
   Still only two decisions. No scores, likes, views or "winners".
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.components.PostBuilder = {
  render(host) {
    /* Own wrapper, so the click handler disappears with this page. */
    host.innerHTML = `<div class="pb-root"></div>`;
    const el = host.firstElementChild;
    const { esc } = BTF.util;
    const D = BTF.data.demo;
    const prev = BTF.store.get().demo;
    const st = { step: 0, image: prev ? prev.image : null, caption: prev ? prev.caption : null };
    const TITLES = ["Brief", "Select photo", "Write caption"];

    const bar = () => {
      const left = st.step === 0
        ? `<a class="ig-modal__left" href="#/explore">Skip</a>`
        : `<button type="button" class="ig-modal__left ig-modal__back" data-back aria-label="Back">${BTF.icon("back")}</button>`;
      const right = st.step < 2
        ? `<button type="button" class="ig-modal__right" data-next>Next</button>`
        : `<button type="button" class="ig-modal__right" data-share>Share</button>`;
      return `<header class="ig-modal__bar">
        ${left}
        <h1 tabindex="-1">${TITLES[st.step]} <span class="ig-modal__count">${st.step + 1} of 3</span></h1>
        ${right}
      </header>`;
    };

    const screenBrief = () => `
      <div class="pb-brief">
        <div class="dm">
          <div class="dm__who"><span class="ig-ring"><span class="ig-avatar ig-avatar--plain">MCN</span></span>
            <div><strong>${esc(D.briefFrom)}</strong><span>fictional message</span></div></div>
          <div class="dm__bubble">
            <p>Hi! You have a new sponsored post.</p>
            <dl class="dm__list">${D.briefLines.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          </div>
        </div>
        <p class="pb-note">You are the creator. Pick a photo and a caption — that’s it. Nothing is posted outside this website.</p>
        <button type="button" class="btn btn--primary btn--lg pb-wide" data-next>Start my post</button>
      </div>`;

    const screenPhoto = () => `
      <div class="pb-photos" role="radiogroup" aria-label="Choose a photo">
        ${["polished", "casual"].map((k) => {
          const o = D.images[k];
          const on = st.image === k;
          return `<button type="button" class="pb-photo ${on ? "is-on" : ""}" role="radio" aria-checked="${on}" data-image="${k}">
            <span class="pb-photo__img">${BTF.art.imageOrSvg(o.art, "")}</span>
            <span class="pb-photo__check" aria-hidden="true"></span>
            <span class="pb-photo__label"><strong>${esc(o.label)}</strong><span>${esc(o.hint)}</span></span>
          </button>`;
        }).join("")}
      </div>
      <p class="pb-status" role="status" aria-live="polite">${st.image ? "Photo selected. Press Next." : "Tap a photo."}</p>`;

    const screenCaption = () => {
      const img = D.images[st.image];
      const cap = st.caption ? D.captions[st.caption] : null;
      return `
      <div class="pb-compose">
        <div class="pb-compose__img">${BTF.art.imageOrSvg(img.art, img.alt)}</div>
        <div class="pb-compose__side">
          <p class="pb-acct"><span class="ig-ring ig-ring--new"><span class="ig-avatar ig-avatar--demo">you</span></span><strong>${esc(D.handle)}</strong></p>
          <div class="pb-capbox ${cap ? "" : "is-empty"}" aria-live="polite">${cap
            ? `${esc(cap.text)}<span class="pb-capbox__tags">${cap.tags.map(esc).join(" ")}</span>`
            : "Choose a caption below…"}</div>
          <div class="pb-capopts" role="radiogroup" aria-label="Choose a caption">
            ${["direct", "routine"].map((k) => {
              const o = D.captions[k];
              const on = st.caption === k;
              return `<button type="button" class="pb-capopt ${on ? "is-on" : ""}" role="radio" aria-checked="${on}" data-caption="${k}">
                <strong>${esc(o.label)}</strong><span>${esc(o.hint)}</span></button>`;
            }).join("")}
          </div>
          <ul class="pb-settings">
            <li><span>Add “Paid partnership” label</span>
              <span class="pb-toggle is-on" role="img" aria-label="On, required">On</span></li>
            <li class="pb-settings__note">Required by the brief. You can’t turn it off in this activity.</li>
            <li><span>Tag product</span><span class="pb-settings__val">${esc(D.product.brand)} ${esc(D.product.name)}</span></li>
          </ul>
          <button type="button" class="btn btn--primary btn--lg pb-wide" data-share>Share to the demo feed</button>
          <p class="pb-status" role="status" aria-live="polite">${cap ? "Ready to share." : ""}</p>
        </div>
      </div>`;
    };

    const paint = (focusTitle) => {
      const body = [screenBrief, screenPhoto, screenCaption][st.step]();
      el.innerHTML = `<div class="ig-modal-wrap"><div class="ig-modal pb pb--step${st.step}">${bar()}<div class="pb__body">${body}</div></div></div>`;
      if (focusTitle) el.querySelector(".ig-modal__bar h1").focus();
    };

    const say = (msg) => {
      const s = el.querySelector(".pb-status");
      if (s) s.textContent = msg;
    };

    el.addEventListener("click", (ev) => {
      const t = ev.target;
      const img = t.closest("[data-image]");
      const cap = t.closest("[data-caption]");
      if (img) { st.image = img.dataset.image; paint(); el.querySelector(`[data-image="${st.image}"]`).focus(); return; }
      if (cap) { st.caption = cap.dataset.caption; paint(); el.querySelector(`[data-caption="${st.caption}"]`).focus(); return; }
      if (t.closest("[data-back]")) { st.step -= 1; paint(true); return; }
      if (t.closest("[data-next]")) {
        if (st.step === 1 && !st.image) return say("Choose a photo first.");
        st.step += 1; paint(true); return;
      }
      if (t.closest("[data-share]")) {
        if (!st.caption) return say("Choose a caption first.");
        BTF.store.publishDemo(st.image, st.caption);
        location.hash = "#/explore/demo";
      }
    });

    paint();
  }
};
