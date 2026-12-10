# Behind the Feed

*Making the hidden work of influencer advertising visible.*
Group 3 · Introduction to Design Studies · Parsons School of Design · Instructor: Claudia Marina

An interactive research exhibition. Visitors make a quick sponsored post (five small choices),
see it appear in a feed, and then read an analysis of the choices behind it — followed by
three research cases, our interview with Lynn Kim, and our sources.

No framework, no build step, no install. Plain HTML, CSS and JavaScript.

---

## Run it

**Option A — simplest:** double-click `index.html`. It opens in your browser and works.

**Option B — local server (recommended while editing):**

```bash
python3 serve.py
```

Then open http://127.0.0.1:8123 . `serve.py` turns off browser caching, so a normal reload
shows your latest CSS/JS. Stop it with `Ctrl+C`.

If a change still doesn't show up, bump the `?v=2` number on the `<link>`/`<script>` tags
in `index.html` (e.g. to `?v=3`).

---

## Pages (hash routes)

| URL | What it is |
| --- | --- |
| `#/` | Title, one line, two buttons |
| `#/create` | **Create a post** activity (2 choices + publish) |
| `#/explore` · `#/explore/<postId>` | Feed (left) + Analysis/Research panel (right) |
| `#/research` · `#/research?src=<sourceId>` | 14 sources A–Z, filter + search, course readings |
| `#/interview` · `#/interview/q7` | Lynn Kim, Q1–Q12 summaries with timestamps |
| `#/process` | What we did, original Google Docs/Slides (lazy previews) |
| `#/about` | Findings, why a website, methods/limits, team, AI use |

The visitor's demo post is kept in `sessionStorage` only (this tab). Nothing is sent anywhere.

---

## File structure

```
index.html              page shell + script order
serve.py                local no-cache server
css/
  base.css      SHARED  tokens (colors, fonts), header, buttons, labels, lens chips
  feed.css      ROY     explore layout, feed, post cards, Create-a-post
  panel.css     JESSICA analysis/research panel, interview excerpt, source/course cards
  pages.css     SHARED  home, research, interview, process, about
js/
  data/         SHARED CONTENT — edit text here, not in components
    site.js        title, questions, argument, 5 lenses, team, documents, process, findings
    sources.js     14 project sources (annotation, how we use it, topics, cases)
    interview.js   Lynn Kim Q1–Q12 (summaries + timestamps + limits)
    course.js      course readings + connections (kept separate from sources)
    posts.js       demo product/options + 3 case posts (+ empty real-post slot)
    analyses.js    analysis for each case + demo analysis per choice
  core/
    util.js        helpers (escape, lookups, evidence labels, lens chips)
    store.js       shared state: selectedPostId, panelMode, demo post
  components/
    icons.js        ROY         line icons for the feed (drawn for this project)
    art.js          ROY/JOANNE  demo illustrations (SVG), case title cards
    PostCard.js     ROY         one feed card + BTF.posts.view() view-model
    Feed.js         ROY         left column
    PostBuilder.js  ROY         Create-a-post activity
    AnalysisPanel.js JESSICA    right panel, Analysis mode (+ BTF.analysis)
    ResearchPanel.js JESSICA    right panel, Research mode
    SourceCard.js   JESSICA     SourceCard, InterviewExcerpt, CourseCard, ProcessFlow
  pages/
    home-explore.js ROY         home, create, explore (feed ↔ panel wiring)
    research.js     JESSICA     research page
    interview.js    JESSICA     interview page
    process-about.js SHARED     process, about, DocCard (lazy Google embeds)
  app.js         SHARED  router
docs/                     (empty — for permitted local PDFs or images of documents)
assets/images/            (put Joanne's graphics here)
```

## Feed look

`#/explore` and `#/create` use a dark, desktop-social-feed layout (`css/feed.css`): left icon
rail, stories row, 470px post column, and a "new post" dialog for the activity. The research
pages keep the light editorial style, and the analysis panel stays light on purpose — the
contrast is the point ("stop scrolling and look behind the post").

Deliberate differences from a real platform: no platform logo or name, and **no like / comment /
share counts** (the project does not invent engagement numbers). In the action row only two
icons are buttons: the speech bubble opens **Analysis**, the paper plane opens **Research**.
The other icons are decoration.

## Who works where

- **Roy** — Create-a-post, feed, post selection, overall wiring: `PostBuilder.js`, `Feed.js`,
  `PostCard.js`, `home-explore.js`, `feed.css`.
- **Jessica** — Analysis/Research panel, interview and source display, lens jumping:
  `AnalysisPanel.js`, `ResearchPanel.js`, `SourceCard.js`, `research.js`, `interview.js`, `panel.css`.
- **Joanne** — post visuals and design: `art.js`, `assets/images/`, colors in `base.css` (talk to the team first).
- **Shared (agree before changing):** everything in `js/data/`, `core/`, `base.css`, `app.js`.

**The contract between feed and panel:** the feed only calls `onSelect(postId)`. The Explore
page sets `BTF.store.selectedPostId` and re-renders the panel. The panel reads everything it
needs with `BTF.analysis.forPost(postId)` and `BTF.posts.view(postId)`. So Roy and Jessica can
change their sides without touching each other's files.

Please don't restyle shared classes (`.btn`, `.lens`, `.ev`) inside your own CSS file — add
a modifier class instead.

---

## Content rules (important)

Every claim on the site is one of these kinds, and they are labelled separately:

| Label on site | Meaning | Where it lives |
| --- | --- | --- |
| From your activity | what the visitor chose just now | `demoAnalysis` |
| Interview summary | Lynn Kim's experience, **summarized** (never put in quotes) | `interview.js` |
| Published research | a source from our bibliography | `sources.js` |
| Our interpretation | the group's reading | `analyses.js` |
| Course reading | an assigned class reading (separate from project sources) | `course.js` |

- Always write **Lynn Kim** (the original doc also says "Haelynn" — same person).
- No direct quotes from Lynn until she approves specific excerpts (`quotes` field, approved: true).
- No made-up numbers, page numbers, view counts, scores, "trust" or "authenticity" ratings.
- Lynn's observations about views are observations, not algorithm facts.
- `needsCheck: true` on a source = we only describe its topic, not its results.
- Course readings with `status: "confirm"` are not yet checked (the site no longer labels them;
  see CONTENT_GAPS.md).

---

## How to add a real public post to a case

Each case in `js/data/posts.js` has a `realPost` slot. Fill **every** field from the original
post, then set `status: "verified"`:

```js
realPost: {
  status: "verified",
  creatorName: "@handle",
  platform: "Instagram Reels",
  originalUrl: "https://…",
  publishedDate: "2026-…",        // only if shown on the original
  accessedDate: "2026-12-…",
  // Recommended: show the ORIGINAL post (nothing copied; loads only after a click)
  media: { type: "embed", src: "https://www.instagram.com/p/XXXX/", alt: "" },
  // Or, only with permission to use the file:
  // media: { type: "image", src: "assets/images/case1.jpg", alt: "Describe the image" },
  // media: { type: "video", src: "assets/images/case1.mp4", alt: "Describe the video" },
  caption: "Exact caption, unedited (or a short excerpt marked with …)",
  sponsorshipEvidence: "Shows a 'Paid partnership with ___' label",
  productTag: null,               // only if the post really tags a product
  recreated: false,               // true → card says "Recreated for analysis"
  observedDetails: ["What you can literally see…"],
  interpretation: "…",
  sourceIds: [], interviewSegmentIds: []
}
```

Do not edit a real caption, hashtag or disclosure label. Do not call a post "paid" unless the
post shows it. Then update the matching analysis in `analyses.js` (change `observedLabel` to
"What you can see", and make clear Lynn's interview is a *comparison*, not this post's process).

## How to replace the demo images

Put two images in `assets/images/` and add to the end of `js/components/art.js`:

```js
BTF.art.overrides.polished = "assets/images/demo-polished.jpg";
BTF.art.overrides.casual   = "assets/images/demo-casual.jpg";
```

Update the `alt` text in `js/data/posts.js` → `BTF.data.demo.images`. If an image fails to
load, the SVG illustration appears instead. If an image is AI-made, say so on the About page,
and never use a real influencer's face.

See also: `RESEARCH_NOTES.md`, `CONTENT_GAPS.md`.

## Presenting

1. Open `#/create` and walk through the three screens: **Brief → Select photo → Write caption → Share**.
2. After Share, the feed opens with your post and its analysis on the right.
3. Press **↓ / →** for the next post and **↑ / ←** for the previous one. The analysis follows.
   Order: your post → Case 01 → Case 02 → Case 03.
