/* =====================================================================
   ROY — PostCard
   One feed card laid out like a desktop social feed post:
   header (avatar ring, name, time, disclosure line) → media → action row
   → caption with "more" → "View analysis".
   No like / view counts: this project does not invent engagement numbers.
   BTF.posts.view(id) turns stored data into what the card needs, so the
   card never has to know whether a post is the demo or a case.
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.posts = {
  /* All posts currently in the feed, in display order. */
  ids() {
    const s = BTF.store.get();
    return (s.demo ? ["demo"] : []).concat(BTF.data.posts.map((p) => p.id));
  },
  exists(id) { return this.ids().includes(id); },

  /* Media for a verified real post.
     type "embed": the ORIGINAL post, loaded from the platform only after a
                   click (nothing is copied; the visitor's browser then
                   connects to that platform). src = the post's permalink.
     type "image" / "video": a file the team has permission to use, in
                   assets/images/. Falls back to the case card if it breaks. */
  realMedia(rp, p) {
    const { esc } = BTF.util;
    const m = rp.media;
    if (m.type === "embed") {
      return `<div class="embed-gate" data-embed-url="${esc(m.src)}">
        ${BTF.art.caseArt(p)}
        <div class="embed-gate__ui">
          <p>Original post on ${esc(rp.platform || "the platform")}</p>
          <button type="button" class="ig-btn" data-load-embed>Load original post</button>
          <p class="embed-gate__fine">Loads content from ${esc(rp.platform || "the platform")}, which may set cookies. ${BTF.util.ext(m.src, "Open it there instead")}</p>
        </div>
      </div>`;
    }
    if (m.type === "video") {
      return `<video class="art-img" src="${esc(m.src)}" controls playsinline preload="metadata" aria-label="${esc(m.alt)}"></video>`;
    }
    return `<img class="art-img" src="${esc(m.src)}" alt="${esc(m.alt)}" loading="lazy" onerror="this.replaceWith(document.createRange().createContextualFragment(BTF.art.caseArt(BTF.util.byId(BTF.data.posts,'${esc(p.id)}'))))">`;
  },

  /* Instagram's official embed script, loaded once, only on request. */
  loadEmbed(gate) {
    const url = gate.dataset.embedUrl;
    gate.innerHTML = `<blockquote class="instagram-media" data-instgrm-permalink="${BTF.util.esc(url)}" data-instgrm-version="14" style="margin:0;width:100%;min-width:0;"><a href="${BTF.util.esc(url)}" target="_blank" rel="noopener noreferrer">View the original post</a></blockquote>`;
    const run = () => window.instgrm && window.instgrm.Embeds.process();
    if (window.instgrm) return run();
    if (!document.getElementById("ig-embed-js")) {
      const s = document.createElement("script");
      s.id = "ig-embed-js";
      s.async = true;
      s.src = "https://www.instagram.com/embed.js";
      s.onload = run;
      s.onerror = () => { gate.insertAdjacentHTML("beforeend", `<p class="embed-gate__fine">The post could not load here. Use the link above.</p>`); };
      document.body.appendChild(s);
    }
  },

  view(id, draft) {
    const D = BTF.data.demo;
    if (id === "demo") {
      const choice = draft || BTF.store.get().demo || {};
      const img = choice.image ? D.images[choice.image] : null;
      const cap = BTF.data.demoCompose(choice);
      return {
        id: "demo",
        kind: "demo",
        handle: D.handle,
        avatar: "you",
        time: "Just now",
        sub: D.disclosure,
        subIsDisclosure: true,
        badge: "Fictional demo",
        media: img
          ? `<div class="demo-media ${choice.edit === "bright" ? "is-bright" : ""}">${BTF.art.imageOrSvg(img.art, img.alt)}</div>`
          : `<div class="art art--empty"><p>Step 1: choose an image</p></div>`,
        mediaNote: img ? "AI-generated image of a fictional product" : "",
        caption: cap ? cap.text : "Step 2: choose a caption.",
        captionEmpty: !cap,
        tags: cap ? cap.tags : [],
        productTag: D.product.brand + " " + D.product.name + " (fictional)",
        link: null,
        lenses: []
      };
    }
    const p = BTF.util.byId(BTF.data.posts, id);
    if (!p) return null;
    const rp = p.realPost;
    const verified = rp && rp.status === "verified";
    return {
      id: p.id,
      kind: "case",
      title: p.title,
      handle: verified ? rp.creatorName : p.handle,
      avatar: p.number,
      tone: p.art.tone,
      time: verified ? rp.publishedDate || "" : "Case " + p.number,
      sub: verified ? rp.sponsorshipEvidence : "Interview case · not a real post",
      subIsDisclosure: verified,
      badge: verified ? (rp.recreated ? "Recreated for analysis" : "Real post") : "Interview case",
      media: verified && rp.media ? BTF.posts.realMedia(rp, p) : BTF.art.caseArt(p),
      mediaNote: verified ? "" : p.basedOn,
      caption: verified ? rp.caption : p.caption,
      tags: [],
      productTag: verified ? rp.productTag : null,
      link: verified ? rp.originalUrl : null,
      lenses: p.lenses
    };
  }
};

/* Likes and saves: kept in memory for this visit only (not stored). */
BTF.reactions = BTF.reactions || { liked: new Set(), saved: new Set() };
const BIG_HEART = '<svg viewBox="0 0 24 24" width="96" height="96" focusable="false"><path d="M12 20.3 4.4 12.8a4.7 4.7 0 0 1 6.7-6.6l.9.9.9-.9a4.7 4.7 0 0 1 6.7 6.6z" fill="#ff3040"/></svg>';

BTF.components.PostCard = function (vm, opts = {}) {
  const { esc, topicChip, ext } = BTF.util;
  const I = BTF.icon;
  const selected = !!opts.selected;
  const preview = !!opts.preview;
  const titleId = `post-${vm.id}${preview ? "-preview" : ""}-title`;
  const LIMIT = 96;
  const liked = BTF.reactions.liked.has(vm.id);
  const saved = BTF.reactions.saved.has(vm.id);

  /* Caption: short version + working "more" button, like a feed. */
  const full = esc(vm.caption);
  const long = !vm.captionEmpty && vm.caption.length > LIMIT && !preview;
  const short = long ? esc(vm.caption.slice(0, LIMIT).replace(/\s+\S*$/, "")) : full;
  const captionHtml = long
    ? `<span class="ig-cap__short">${short}… <button type="button" class="ig-more" data-more>more</button></span><span class="ig-cap__full" hidden>${full}</span>`
    : full;

  const lenses = vm.lenses.length
    ? `<p class="pc-lenses"><span class="sr-only">Lenses: </span>${vm.lenses.map((l) => topicChip(l)).join("")}</p>`
    : "";

  /* Action row. Only the icons that do something are buttons. */
  const actions = preview
    ? `<div class="ig-actions" aria-hidden="true">
        <span class="ig-act ig-act--still">${I("heart")}</span><span class="ig-act ig-act--still">${I("comment")}</span>
        <span class="ig-act ig-act--still">${I("repost")}</span><span class="ig-act ig-act--still">${I("send")}</span>
        <span class="ig-act ig-act--still ig-act--end">${I("bookmark")}</span>
      </div>`
    : `<div class="ig-actions">
        <button type="button" class="ig-act ig-like ${liked ? "is-on" : ""}" data-like aria-pressed="${liked}" aria-label="Like" title="Like">${I("heart")}</button>
        <button type="button" class="ig-act" data-select="${esc(vm.id)}" aria-label="Analysis of this post" title="Analysis">${I("comment")}</button>
        <span class="ig-act ig-act--still" aria-hidden="true">${I("repost")}</span>
        <button type="button" class="ig-act" data-research="${esc(vm.id)}" aria-label="Research behind this post" title="Research">${I("send")}</button>
        <button type="button" class="ig-act ig-act--end ig-save ${saved ? "is-on" : ""}" data-save aria-pressed="${saved}" aria-label="Save" title="Save">${I("bookmark")}</button>
      </div>`;

  const foot = preview
    ? ""
    : `<p class="ig-foot">
        <button type="button" class="ig-viewan" data-select="${esc(vm.id)}" aria-pressed="${selected}" aria-describedby="${titleId}">
          <span class="when-off">View analysis</span><span class="when-on">Analysis open</span>
        </button>
        ${vm.link ? ext(vm.link, "Original post", "pc-link") : ""}
      </p>`;

  return `<article class="post-card ig-post ${selected ? "is-selected" : ""} ${preview ? "is-preview" : ""}" data-post-id="${esc(vm.id)}" aria-labelledby="${titleId}">
    <header class="ig-head">
      <span class="ig-ring ${vm.kind === "demo" && !preview ? "ig-ring--new" : ""}" aria-hidden="true">
        <span class="ig-avatar ig-avatar--${vm.kind} ${vm.tone ? "tone-" + esc(vm.tone) : ""}">${esc(vm.avatar)}</span>
      </span>
      <div class="ig-who">
        <p class="ig-line1"><strong id="${titleId}">${esc(vm.handle)}</strong>${vm.time ? ` <span class="ig-dot" aria-hidden="true">•</span> <span class="ig-time">${esc(vm.time)}</span>` : ""}</p>
        ${vm.sub ? `<p class="ig-line2 ${vm.subIsDisclosure ? "is-disclosure" : ""}">${esc(vm.sub)}</p>` : ""}
      </div>
      <span class="pc-badge pc-badge--${vm.kind}">${esc(vm.badge)}</span>
    </header>
    <div class="ig-media">${vm.media}${preview ? "" : `<span class="ig-bigheart" aria-hidden="true">${BIG_HEART}</span>`}</div>
    ${actions}
    <div class="ig-body">
      <p class="ig-cap ${vm.captionEmpty ? "is-empty" : ""}"><strong>${esc(vm.handle)}</strong> ${captionHtml}</p>
      ${vm.tags.length ? `<p class="ig-tags">${vm.tags.map(esc).join(" ")}</p>` : ""}
      ${foot}
    </div>
  </article>`;
};
