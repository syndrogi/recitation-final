/* =====================================================================
   SHARED — Router. Hash routes so the site works from a plain file:
   #/            home
   #/create      Create a post
   #/explore[/id]  feed + panel
   #/research[?src=id]
   #/interview[/q3]
   #/process   #/about
   ===================================================================== */
(function () {
  const main = document.getElementById("main");
  const routes = {
    "": { fn: BTF.pages.home, title: "Behind the Feed", nav: null },
    create: { fn: BTF.pages.create, title: "Create a post", nav: "explore" },
    explore: { fn: BTF.pages.explore, title: "Explore", nav: "explore" },
    research: { fn: BTF.pages.research, title: "Research", nav: "research" },
    interview: { fn: BTF.pages.interview, title: "Interview", nav: "interview" },
    process: { fn: BTF.pages.process, title: "Process", nav: "process" },
    about: { fn: BTF.pages.about, title: "About", nav: "about" }
  };
  let first = true;

  function parse() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const [name, arg] = path.split("/");
    const query = {};
    if (qs) new URLSearchParams(qs).forEach((v, k) => (query[k] = v));
    return { name: name || "", arg, query };
  }

  function render() {
    const { name, arg, query } = parse();
    const r = routes[name];
    document.body.dataset.route = r ? name || "home" : "missing";
    if (!r) {
      main.innerHTML = `<div class="page"><h1 tabindex="-1">Page not found</h1><p><a href="#/">Go to the start</a></p></div>`;
    } else {
      try {
        r.fn(main, arg, query);
      } catch (err) {
        console.error(err);
        main.innerHTML = `<div class="page"><h1 tabindex="-1">Something went wrong</h1><p>This part of the site could not load. <a href="#/">Go to the start</a>.</p></div>`;
      }
    }
    document.title = r && name ? `${r.title} — Behind the Feed` : "Behind the Feed";
    document.querySelectorAll(".nav a, .rail a[data-nav]").forEach((a) => {
      const key = a.closest(".rail") && name === "create" ? "create" : r && r.nav;
      const on = r && a.dataset.nav === key;
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    const deepLink = (name === "interview" && arg) || (name === "research" && query.src);
    if (!deepLink) window.scrollTo(0, 0);
    if (!first) {
      const h = main.querySelector("h1[tabindex]");
      if (h) h.focus({ preventScroll: true });
    }
    first = false;
  }

  document.querySelectorAll("[data-ico]").forEach((el) => {
    el.outerHTML = BTF.icon(el.dataset.ico);
  });
  window.addEventListener("hashchange", render);
  render();
})();
