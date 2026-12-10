/* =====================================================================
   ROY + JOANNE — Post visuals
   Fictional demo images are drawn as SVG illustrations (not photos).
   To swap in Joanne's graphics: put files in assets/images/ and set
   BTF.art.overrides.polished = "assets/images/your-file.jpg" (same for
   "casual"). A broken image falls back to the SVG automatically.
   ===================================================================== */
window.BTF = window.BTF || {};

BTF.art = (function () {
  let uid = 0;
  const overrides = { polished: null, casual: null, hand: null };

  function bottle(u, x, y, s, rot) {
    return `
    <g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
      <ellipse cx="0" cy="152" rx="52" ry="9" fill="#000" opacity=".12"/>
      <rect x="-12" y="-70" width="24" height="46" rx="12" fill="#2a2522"/>
      <rect x="-8" y="-64" width="4" height="30" rx="2" fill="#fff" opacity=".18"/>
      <rect x="-15" y="-28" width="30" height="20" rx="3" fill="#b9a99a"/>
      <rect x="-40" y="-10" width="80" height="160" rx="16" fill="url(#glass${u})" stroke="#fff" stroke-opacity=".7"/>
      <rect x="-36" y="40" width="72" height="106" rx="12" fill="#f2c3ad" opacity=".55"/>
      <rect x="-30" y="34" width="60" height="58" rx="3" fill="#fbf8f3"/>
      <text x="0" y="58" text-anchor="middle" font-family="Georgia, serif" font-size="15" letter-spacing="3" fill="#2a2522">LULL</text>
      <text x="0" y="74" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="6.5" letter-spacing="1" fill="#6b625a">DAILY WATER SERUM</text>
      <text x="0" y="84" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="5.5" fill="#8b8178">30 ml</text>
      <rect x="-32" y="-4" width="6" height="140" rx="3" fill="#fff" opacity=".45"/>
    </g>`;
  }

  function polished() {
    const u = ++uid;
    return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe4da"/><stop offset="1" stop-color="#dcc6b5"/></linearGradient>
        <radialGradient id="glow${u}" cx=".7" cy=".2" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
        <linearGradient id="glass${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#f6ede6" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient>
        <linearGradient id="stone${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe8e0"/><stop offset="1" stop-color="#d8ccc0"/></linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#bg${u})"/>
      <rect width="400" height="500" fill="url(#glow${u})"/>
      <path d="M0 380 Q200 350 400 380 V500 H0Z" fill="#d4bfae"/>
      <ellipse cx="200" cy="420" rx="120" ry="20" fill="#000" opacity=".08"/>
      <rect x="90" y="352" width="220" height="70" fill="url(#stone${u})"/>
      <ellipse cx="200" cy="422" rx="110" ry="16" fill="#d2c5b8"/>
      <ellipse cx="200" cy="352" rx="110" ry="18" fill="#f5efe8"/>
      ${bottle(u, 200, 200, 1, 0)}
      <circle cx="292" cy="340" r="6" fill="#fff" opacity=".7"/>
      <circle cx="306" cy="332" r="3" fill="#fff" opacity=".6"/>
      <circle cx="112" cy="344" r="4" fill="#fff" opacity=".6"/>
      <path d="M318 130 q30 40 4 90" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/>
    </svg>`;
  }

  function casual() {
    const u = ++uid;
    return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wall${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ece6dc"/><stop offset="1" stop-color="#dcd4c7"/></linearGradient>
        <linearGradient id="glass${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity=".3"/></linearGradient>
        <linearGradient id="sun${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4d6" stop-opacity=".9"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></linearGradient>
      </defs>
      <rect width="400" height="500" fill="url(#wall${u})"/>
      <g stroke="#cfc6b8" stroke-width="1.2">
        <path d="M0 60 H400 M0 130 H400 M0 200 H400 M0 270 H400"/>
        <path d="M70 0 V330 M150 0 V330 M230 0 V330 M310 0 V330"/>
      </g>
      <polygon points="190,0 400,0 400,250 300,330 90,330" fill="url(#sun${u})"/>
      <rect x="0" y="318" width="400" height="16" fill="#e9e1d4"/>
      <rect x="0" y="334" width="400" height="166" fill="#c9b8a4"/>
      <rect x="0" y="334" width="400" height="6" fill="#b7a590"/>
      <!-- mug -->
      <g transform="translate(70 236)">
        <ellipse cx="38" cy="96" rx="44" ry="7" fill="#000" opacity=".12"/>
        <path d="M76 30 q26 2 22 28 q-4 22 -24 20" stroke="#e7ddd0" stroke-width="10" fill="none"/>
        <rect x="0" y="12" width="78" height="84" rx="10" fill="#f3ede4"/>
        <ellipse cx="39" cy="14" rx="39" ry="8" fill="#e5dbcd"/>
        <ellipse cx="39" cy="15" rx="33" ry="5.5" fill="#6b4a33"/>
        <path d="M24 -6 q6 -10 0 -20 M44 -4 q6 -12 0 -24" stroke="#fff" stroke-opacity=".7" stroke-width="2.5" fill="none"/>
      </g>
      <!-- towel -->
      <g transform="translate(270 270)">
        <rect x="0" y="22" width="120" height="44" rx="6" fill="#8fa697"/>
        <rect x="6" y="0" width="112" height="30" rx="6" fill="#a2b7a8"/>
        <path d="M10 14 H110" stroke="#8fa697" stroke-width="2"/>
      </g>
      <!-- plant -->
      <g transform="translate(330 196)">
        <rect x="-14" y="50" width="28" height="30" rx="4" fill="#fff" opacity=".55"/>
        <path d="M0 52 q-4 -30 -20 -46 M0 52 q4 -34 18 -50 M0 52 q0 -30 2 -52" stroke="#6f8a62" stroke-width="3" fill="none"/>
        <ellipse cx="-20" cy="6" rx="9" ry="5" fill="#7d9a6f" transform="rotate(-40 -20 6)"/>
        <ellipse cx="18" cy="2" rx="9" ry="5" fill="#7d9a6f" transform="rotate(40 18 2)"/>
        <ellipse cx="2" cy="-2" rx="5" ry="9" fill="#86a377"/>
      </g>
      ${bottle(u, 212, 205, 0.78, -6)}
      <!-- cap lying down -->
      <g transform="translate(244 322) rotate(80)"><rect x="-8" y="-20" width="16" height="34" rx="8" fill="#2a2522"/></g>
      <circle cx="160" cy="330" r="3" fill="#fff" opacity=".7"/>
    </svg>`;
  }

  function imageOrSvg(kind, alt) {
    const svg = kind === "polished" ? polished() : casual(); /* "hand" falls back to the casual drawing */
    const o = overrides[kind];
    if (!o) {
      return alt
        ? `<div class="art" role="img" aria-label="${BTF.util.esc(alt)}">${svg}</div>`
        : `<div class="art" aria-hidden="true">${svg}</div>`;
    }
    const fallback = encodeURIComponent(svg);
    return `<img class="art-img" src="${BTF.util.esc(o)}" alt="${BTF.util.esc(alt)}" loading="lazy"
      onerror="this.onerror=null;this.src='data:image/svg+xml,${fallback}'">`;
  }

  /* Case visual. With `post.photo` (an AI-generated scene, no faces) the photo
     shows with the case number and title on top; if it fails to load, the
     typographic title card below is shown instead. */
  function caseArt(post) {
    const e = BTF.util.esc;
    if (post.photo) {
      return `<div class="case-photo">
        <img src="${e(post.photo)}" alt="${e(post.photoAlt || "")}" loading="lazy"
          onerror="this.parentNode.classList.add('is-broken')">
        <div class="case-photo__cap" aria-hidden="true"><span>${e(post.number)}</span>${e(post.title)}</div>
        <div class="case-photo__fallback">${caseCard(post)}</div>
      </div>`;
    }
    return caseCard(post);
  }

  function caseCard(post) {
    const e = BTF.util.esc;
    const kw = post.art.keywords
      .map((k, i) => `<li style="--i:${i}">${e(k)}</li>`)
      .join("");
    return `<div class="case-art case-art--${e(post.art.tone)}" role="img" aria-label="Case ${e(post.number)} title card: ${e(post.title)}">
      <span class="case-art__num" aria-hidden="true">${e(post.number)}</span>
      <p class="case-art__title" aria-hidden="true">${e(post.title)}</p>
      <ul class="case-art__kw" aria-hidden="true">${kw}</ul>
    </div>`;
  }

  return { polished, casual, imageOrSvg, caseArt, overrides };
})();

/* AI-generated photos (Higgsfield) of the fictional Lull serum. No real
   person; the hand shot shows no face. Missing files fall back to the SVGs. */
BTF.art.overrides.polished = "assets/images/hf_20261210_174038_8da955ce-4e92-48f2-b65a-67522ea07aa5.jpg";
BTF.art.overrides.casual = "assets/images/hf_20261210_174041_463887e1-8c6f-463c-8578-a523c4e3dcc1.jpg";
BTF.art.overrides.hand = "assets/images/hf_20261210_174040_7ff262a9-0eda-4356-99ed-2e084fda6416.jpg";
