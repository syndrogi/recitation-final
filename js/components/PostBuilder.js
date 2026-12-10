/* =====================================================================
   ROY — PostBuilder ("Create a post" activity, about one minute)
   Four short screens, like a real posting flow:
     1 Brief    — the (fictional) message from the agency
     2 Photo    — choose one of three photos, then a filter
     3 Caption  — choose one of three captions and where #ad goes;
                  the "Paid partnership" label is locked on
     4 Brand    — one note from the brand: add their line or keep yours
   Five small decisions. No scores, likes, views or "winners".
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.components.PostBuilder = {
  render(host) {
    /* Own wrapper, so the click handler disappears with this page. */
    host.innerHTML = `<div class="pb-root"></div>`;
    const el = host.firstElementChild;
    const { esc } = BTF.util;
    const D = BTF.data.demo;
    const prev = BTF.store.get().demo || {};
    const st = {
      step: 0,
      image: prev.image || null,
      edit: prev.edit || null,
      caption: prev.caption || null,
      adPlace: prev.adPlace || null,
      feedback: prev.feedback || null
    };
    const TITLES = ["Brief", "Select photo", "Write caption", "Brand note"];
    const LAST = TITLES.length - 1;

    const bar = () => {
      const left = st.step === 0
        ? `<a class="ig-modal__left" href="#/explore">Skip</a>`
        : `<button type="button" class="ig-modal__left ig-modal__back" data-back aria-label="Back">${BTF.icon("back")}</button>`;
      const right = st.step < LAST
        ? `<button type="button" class="ig-modal__right" data-next>Next</button>`
        : `<button type="button" class="ig-modal__right" data-share>Share</button>`;
      return `<header class="ig-modal__bar">
        ${left}
        <h1 tabindex="-1">${TITLES[st.step]} <span class="ig-modal__count">${st.step + 1} of ${TITLES.length}</span></h1>
        ${right}
      </header>`;
    };

    /* A group of radio-style option buttons. */
    const options = (group, label, map, current, cls) => `
      <div class="${cls}" role="radiogroup" aria-label="${esc(label)}">
        ${Object.keys(map).map((k) => {
          const o = map[k];
          const on = current === k;
          return `<button type="button" class="pb-capopt ${on ? "is-on" : ""}" role="radio" aria-checked="${on}" data-${group}="${k}">
            <strong>${esc(o.label)}</strong><span>${esc(o.hint)}</span></button>`;
        }).join("")}
      </div>`;

    const photo = () => {
      const img = D.images[st.image];
      return `<div class="pb-compose__img demo-media ${st.edit === "bright" ? "is-bright" : ""}">${BTF.art.imageOrSvg(img.art, img.alt)}</div>`;
    };

    const capBox = () => {
      const c = BTF.data.demoCompose(st);
      return `<div class="pb-capbox ${c ? "" : "is-empty"}" aria-live="polite">${c
        ? `${esc(c.text)}<span class="pb-capbox__tags">${c.tags.map(esc).join(" ")}</span>`
        : "Choose a caption below…"}</div>`;
    };

    const acct = () =>
      `<p class="pb-acct"><span class="ig-ring ig-ring--new"><span class="ig-avatar ig-avatar--demo">you</span></span><strong>${esc(D.handle)}</strong></p>`;

    const agency = (inner) => `
      <div class="dm">
        <div class="dm__who"><span class="ig-ring"><span class="ig-avatar ig-avatar--plain">MCN</span></span>
          <div><strong>${esc(D.briefFrom)}</strong><span>fictional message</span></div></div>
        <div class="dm__bubble">${inner}</div>
      </div>`;

    const screenBrief = () => `
      <div class="pb-brief">
        ${agency(`<p>Hi! You have a new sponsored post.</p>
          <dl class="dm__list">${D.briefLines.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`)}
        <p class="pb-note">You are the creator. Pick a photo, a filter and a caption, then answer the brand. Nothing is posted outside this website.</p>
        <button type="button" class="btn btn--primary btn--lg pb-wide" data-next>Start my post</button>
      </div>`;

    const screenPhoto = () => `
      <div class="pb-photos" role="radiogroup" aria-label="Choose a photo">
        ${Object.keys(D.images).map((k) => {
          const o = D.images[k];
          const on = st.image === k;
          return `<button type="button" class="pb-photo ${on ? "is-on" : ""}" role="radio" aria-checked="${on}" data-image="${k}">
            <span class="pb-photo__img demo-media ${on && st.edit === "bright" ? "is-bright" : ""}">${BTF.art.imageOrSvg(o.art, "")}</span>
            <span class="pb-photo__check" aria-hidden="true"></span>
            <span class="pb-photo__label"><strong>${esc(o.label)}</strong><span>${esc(o.hint)}</span></span>
          </button>`;
        }).join("")}
      </div>
      <h2 class="pb-sub">Filter</h2>
      ${options("edit", "Choose a filter", D.edits, st.edit, "pb-capopts pb-capopts--row")}
      <p class="pb-status" role="status" aria-live="polite">${st.image && st.edit ? "Ready. Press Next." : "Tap a photo, then a filter."}</p>`;

    const screenCaption = () => `
      <div class="pb-compose">
        ${photo()}
        <div class="pb-compose__side">
          ${acct()}
          ${capBox()}
          ${options("caption", "Choose a caption", D.captions, st.caption, "pb-capopts")}
          <h2 class="pb-sub">Where does #ad go?</h2>
          ${options("adplace", "Choose where #ad goes", D.adPlaces, st.adPlace, "pb-capopts pb-capopts--row")}
          <ul class="pb-settings">
            <li><span>Add “Paid partnership” label</span>
              <span class="pb-toggle is-on" role="img" aria-label="On, required">On</span></li>
            <li class="pb-settings__note">Required by the brief. You can’t turn it off in this activity.</li>
          </ul>
          <button type="button" class="btn btn--primary btn--lg pb-wide" data-next>Send to the brand</button>
          <p class="pb-status" role="status" aria-live="polite"></p>
        </div>
      </div>`;

    const screenBrand = () => `
      <div class="pb-compose">
        ${photo()}
        <div class="pb-compose__side">
          ${agency(`<p>${esc(D.feedback.note)}</p>`)}
          ${options("feedback", "Answer the brand", D.feedback.options, st.feedback, "pb-capopts pb-capopts--row")}
          ${acct()}
          ${capBox()}
          <ul class="pb-settings">
            <li><span>Tag product</span><span class="pb-settings__val">${esc(D.product.brand)} ${esc(D.product.name)}</span></li>
          </ul>
          <button type="button" class="btn btn--primary btn--lg pb-wide" data-share>Share to the demo feed</button>
          <p class="pb-status" role="status" aria-live="polite">${st.feedback ? "Ready to share." : ""}</p>
        </div>
      </div>`;

    const paint = (focusTitle) => {
      const body = [screenBrief, screenPhoto, screenCaption, screenBrand][st.step]();
      el.innerHTML = `<div class="ig-modal-wrap"><div class="ig-modal pb pb--step${st.step}">${bar()}<div class="pb__body">${body}</div></div></div>`;
      if (focusTitle) el.querySelector(".ig-modal__bar h1").focus();
    };

    const say = (msg) => {
      const s = el.querySelector(".pb-status");
      if (s) s.textContent = msg;
    };

    /* data attribute → state key */
    const PICKS = { image: "image", edit: "edit", caption: "caption", adplace: "adPlace", feedback: "feedback" };

    el.addEventListener("click", (ev) => {
      const t = ev.target;
      for (const attr of Object.keys(PICKS)) {
        const b = t.closest(`[data-${attr}]`);
        if (b) {
          const v = b.getAttribute(`data-${attr}`);
          st[PICKS[attr]] = v;
          paint();
          el.querySelector(`[data-${attr}="${v}"]`).focus();
          return;
        }
      }
      if (t.closest("[data-back]")) { st.step -= 1; paint(true); return; }
      if (t.closest("[data-next]")) {
        if (st.step === 1 && !st.image) return say("Choose a photo first.");
        if (st.step === 1 && !st.edit) return say("Choose a filter.");
        if (st.step === 2 && !st.caption) return say("Choose a caption first.");
        if (st.step === 2 && !st.adPlace) return say("Choose where #ad goes.");
        st.step += 1; paint(true); return;
      }
      if (t.closest("[data-share]")) {
        if (!st.feedback) return say("Answer the brand first.");
        BTF.store.publishDemo({
          image: st.image, edit: st.edit, caption: st.caption, adPlace: st.adPlace, feedback: st.feedback
        });
        location.hash = "#/explore/demo";
      }
    });

    paint();
  }
};
