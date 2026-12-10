/* =====================================================================
   ROY — Feed (stories row + posts)
   Talks to the panel only through onSelect(postId, { mode }).
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.components.Feed = {
  stories() {
    const { esc } = BTF.util;
    const s = BTF.store.get();
    const items = [];
    items.push(s.demo
      ? { label: "Your post", avatar: "you", cls: "ig-avatar--demo", select: "demo" }
      : { label: "Create", avatar: "+", cls: "ig-avatar--add", href: "#/create", seen: true });
    BTF.data.posts.forEach((p) =>
      items.push({ label: `Case ${p.number}`, avatar: p.number, cls: `tone-${p.art.tone}`, select: p.id })
    );
    items.push({ label: "Interview", avatar: "Q12", cls: "ig-avatar--plain", href: "#/interview" });
    items.push({ label: "Sources", avatar: "14", cls: "ig-avatar--plain", href: "#/research" });

    const one = (it) => {
      const inner = `<span class="ig-ring ig-ring--story ${it.seen ? "is-seen" : ""}" aria-hidden="true">
          <span class="ig-avatar ${it.cls}">${esc(it.avatar)}</span></span>
        <span class="story__label">${esc(it.label)}</span>`;
      return it.href
        ? `<li><a class="story" href="${it.href}">${inner}</a></li>`
        : `<li><button type="button" class="story" data-select="${esc(it.select)}">${inner}</button></li>`;
    };
    return `<nav class="stories" aria-label="Jump to"><ul>${items.map(one).join("")}</ul></nav>`;
  },

  render(el, { selectedId, onSelect }) {
    const s = BTF.store.get();
    const cards = BTF.posts.ids()
      .map((id) => BTF.components.PostCard(BTF.posts.view(id), { selected: id === selectedId }))
      .join("");

    const invite = s.demo
      ? ""
      : `<aside class="feed-invite">
          <p><strong>Your post goes here.</strong> Make a sponsored post in a few quick choices, and it becomes the first case we analyze.</p>
          <a class="ig-btn" href="#/create">Create a post</a>
        </aside>`;

    el.innerHTML = `
      ${this.stories()}
      <h2 class="sr-only">Feed</h2>
      ${invite}
      <div class="feed-list">${cards}</div>
      <p class="feed-end">${s.demo
        ? `You’re all caught up. <a href="#/create">Edit my post</a> · <button type="button" class="linklike" data-reset>Remove my post</button>`
        : "You’re all caught up."}</p>
    `;

    /* Double-click the picture to like, as on a phone feed. */
    el.addEventListener("dblclick", (ev) => {
      const media = ev.target.closest(".ig-media");
      const card = media && media.closest(".post-card:not(.is-preview)");
      if (!card || ev.target.closest("a, button")) return;
      ev.preventDefault();
      window.getSelection && window.getSelection().removeAllRanges();
      this.setLike(card, true);
    });

    el.addEventListener("click", (ev) => {
      const t = ev.target;
      const more = t.closest("[data-more]");
      if (more) {
        const cap = more.closest(".ig-cap");
        cap.querySelector(".ig-cap__short").hidden = true;
        cap.querySelector(".ig-cap__full").hidden = false;
        return;
      }
      const like = t.closest("[data-like]");
      if (like) {
        const card = like.closest(".post-card");
        this.setLike(card, !like.classList.contains("is-on"));
        return;
      }
      const save = t.closest("[data-save]");
      if (save) {
        const on = !save.classList.contains("is-on");
        const id = save.closest(".post-card").dataset.postId;
        BTF.reactions.saved[on ? "add" : "delete"](id);
        save.classList.toggle("is-on", on);
        save.setAttribute("aria-pressed", String(on));
        this.pop(save);
        return;
      }
      const loadEmbed = t.closest("[data-load-embed]");
      if (loadEmbed) {
        BTF.posts.loadEmbed(loadEmbed.closest(".embed-gate"));
        return;
      }
      const res = t.closest("[data-research]");
      const sel = t.closest("[data-select]");
      const reset = t.closest("[data-reset]");
      if (res) onSelect(res.dataset.research, { mode: "research" });
      else if (sel && sel.closest(".stories")) onSelect(sel.dataset.select, { toPost: true });
      else if (sel) onSelect(sel.dataset.select, { jump: !!sel.closest(".ig-foot") });
      else if (reset) {
        BTF.store.resetDemo();
        location.hash = "#/create";
      } else {
        /* Clicking the picture or caption area also selects the post. */
        const card = t.closest(".post-card");
        if (card && !t.closest("a, button")) onSelect(card.dataset.postId);
      }
    });
  },

  /* Like a post: red heart in the action row; when liking, a big heart
     pops in the middle of the picture. */
  setLike(card, on) {
    const btn = card.querySelector("[data-like]");
    BTF.reactions.liked[on ? "add" : "delete"](card.dataset.postId);
    btn.classList.toggle("is-on", on);
    btn.setAttribute("aria-pressed", String(on));
    this.pop(btn);
    if (on) this.pop(card.querySelector(".ig-bigheart"));
  },

  pop(node) {
    if (!node) return;
    node.classList.remove("is-pop");
    void node.offsetWidth; /* restart the animation */
    node.classList.add("is-pop");
  },

  markSelected(el, id) {
    el.querySelectorAll(".post-card").forEach((c) => {
      const on = c.dataset.postId === id;
      c.classList.toggle("is-selected", on);
      c.querySelectorAll(".ig-viewan").forEach((b) => b.setAttribute("aria-pressed", String(on)));
    });
  }
};
