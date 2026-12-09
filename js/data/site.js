/* =====================================================================
   SHARED DATA — Site-wide content: lenses, team, documents, process
   ===================================================================== */
window.BTF = window.BTF || {};
BTF.data = BTF.data || {};

BTF.data.site = {
  title: "BEHIND THE FEED",
  subtitle: "Making the hidden work of influencer advertising visible.",
  hook: "Make a post. Then see what went into it.",
  course: "Introduction to Design Studies",
  school: "Parsons School of Design",
  instructor: "Claudia Marina",
  group: "Group 3",
  originalQuestion:
    "How have social media and influencer culture changed how advertising is performed today?",
  focusedQuestion:
    "How do creators, brands, and followers negotiate what counts as authentic in sponsored short-form videos?",
  argument:
    "Influencer advertising extends design beyond an ad’s appearance to the ongoing management of identity, credibility, and audience relationships.",
  plainArgument: "Design does not end with the image. It also shapes the relationships around it."
};

/* The five analysis lenses. They are tags on each case — not pages. */
BTF.data.topics = [
  { id: "identity", label: "Identity", question: "Who is the creator expected to be?" },
  { id: "production", label: "Production", question: "What work and which people made this?" },
  { id: "authenticity", label: "Authenticity", question: "Why does it feel real — and to whom?" },
  { id: "audience", label: "Audience", question: "How do followers take part?" },
  { id: "visibility", label: "Visibility", question: "How does it get seen — and what does that change?" }
];

/* Only confirmed production roles. Do not add proposed roles as facts. */
BTF.data.team = {
  members: ["Roy Son", "Joanne Pahng", "Jessica Lee", "Dania", "Hayeong Lee"],
  confirmedRoles: [
    { who: "Roy Son and Jessica Lee", role: "Website development" },
    { who: "Joanne Pahng", role: "Graphics and website contribution" }
  ],
  pendingNote:
    "Dania’s and Hayeong Lee’s roles in making this website are still being confirmed. All five members took part in the research and annotated bibliography."
};

/* Original documents. `access` was checked on 2026-12-08 by trying to open
   each file without signing in. Re-check before presenting. */
BTF.data.documents = [
  {
    id: "doc-a",
    title: "Group research and annotated bibliography",
    kind: "Google Slides",
    role: "Our starting question, research roles, and annotated sources.",
    url: "https://docs.google.com/presentation/d/1tzyktEpNT-vDH1QKO-9TJc_pdJo-tG_1S5U10N_SQc8/edit",
    embed: "https://docs.google.com/presentation/d/1tzyktEpNT-vDH1QKO-9TJc_pdJo-tG_1S5U10N_SQc8/embed",
    access: "open"
  },
  {
    id: "doc-b",
    title: "Final project plan",
    kind: "Google Slides",
    role: "Our working argument, the website format, and the production plan.",
    url: "https://docs.google.com/presentation/d/1-1VQmPNjf1jLKrDKyOdpHglC-jnhavT-Z9liz5-wBTw/edit",
    embed: "https://docs.google.com/presentation/d/1-1VQmPNjf1jLKrDKyOdpHglC-jnhavT-Z9liz5-wBTw/embed",
    access: "open"
  },
  {
    id: "doc-c",
    title: "Interview questions and timestamped notes",
    kind: "Google Docs",
    role: "The 12 interview questions and notes with timestamps.",
    url: "https://docs.google.com/document/d/122qoZjzHQLwI7PDrDbTjYrflI778vaVWIQ29nX__jUw/edit",
    embed: null,
    access: "restricted"
  },
  {
    id: "doc-d",
    title: "Roy Son — Post-interview reflection",
    kind: "Google Docs",
    role: "How the interview changed our question.",
    url: "https://docs.google.com/document/d/1-CulTHnCgQTsMTpr3c7cgT-_E_nfM0E97Pp2sarlRkY/edit",
    embed: "https://docs.google.com/document/d/1-CulTHnCgQTsMTpr3c7cgT-_E_nfM0E97Pp2sarlRkY/preview",
    access: "open"
  },
  {
    id: "doc-e",
    title: "Roy Son — Design Dictionary entry: Visibility",
    kind: "Google Docs",
    role: "A short definition of visibility for this project.",
    url: "https://docs.google.com/document/d/1269zbrhk7EEJJw5e0QWTiKYGeJZ-6pVf7vRXRl7MGZA/edit",
    embed: null,
    access: "restricted"
  },
  {
    id: "doc-f",
    title: "Class activities and end-of-term reflection",
    kind: "Google Slides (shared class file)",
    role: "A class-wide file. Only our group’s own slides relate to this project.",
    url: "https://docs.google.com/presentation/d/1uOgWb0Fto9a2a6yuXp7km4tBLOX8ZNYf841eszRbi4E/edit",
    embed: null,
    access: "restricted"
  }
];

/* Only steps that actually happened, or are clearly marked as planned. */
BTF.data.processSteps = [
  {
    id: "p1",
    label: "Starting question",
    status: "done",
    text:
      "We began with a broad question: how have social media and influencer culture changed how advertising is performed today? We asked three smaller questions — what are we overlooking, what shaped this, and what happened because of it.",
    docIds: ["doc-a"]
  },
  {
    id: "p2",
    label: "Literature research",
    status: "done",
    text:
      "Each member took a research focus and wrote an annotated bibliography. Together we collected 14 sources on self-branding, authenticity, audiences, platform visibility and creative labor.",
    docIds: ["doc-a"]
  },
  {
    id: "p3",
    label: "Interview preparation",
    status: "done",
    text:
      "Members proposed questions from their own research. We combined them into 12 questions for one creator.",
    docIds: ["doc-c"]
  },
  {
    id: "p4",
    label: "The interview",
    status: "done",
    text:
      "We interviewed one creator, Lynn Kim, and kept timestamped notes. We did not run a survey.",
    docIds: ["doc-c"]
  },
  {
    id: "p5",
    label: "What changed",
    status: "done",
    text:
      "The interview moved us from “is a planned ad fake?” toward a narrower question: how do creators, brands and followers negotiate what counts as authentic in sponsored short-form videos?",
    docIds: ["doc-d"]
  },
  {
    id: "p6",
    label: "Choosing a website",
    status: "done",
    text:
      "In our final project plan we chose an interactive website: a familiar feed on one side, the research on the other.",
    docIds: ["doc-b"]
  },
  {
    id: "p7",
    label: "Design and build",
    status: "in-progress",
    text:
      "We changed the plan in two ways. First, we added a short “Create a post” activity so the visitor’s own post becomes the first case. Second, the five lenses became tags inside each analysis instead of five separate tabs, so the panel stays simple: Analysis and Research.",
    docIds: []
  },
  {
    id: "p8",
    label: "Testing",
    status: "planned",
    text:
      "Planned: ask classmates to use the site and explain the main point in their own words, then fix what was unclear. This has not happened yet.",
    docIds: []
  }
];

BTF.data.findings = [
  {
    title: "Identity is designed, then maintained.",
    text: "A recognizable image attracts deals — and brands may ask for it even after the creator has moved on.",
    evidence: "Interview Q2, Q4 · Khamis et al. 2017"
  },
  {
    title: "A casual post can hide many steps and people.",
    text: "Plan, brand feedback, filming, an editor and a final review sit behind one relaxed video.",
    evidence: "Interview Q3 · Duffy 2016"
  },
  {
    title: "Planned and genuine can exist together.",
    text: "Lynn’s conditions — fit, prior use, honest drawbacks — are how she tries to keep a paid post credible.",
    evidence: "Interview Q7 · Audrezet et al. 2020"
  },
  {
    title: "Followers shape content before it is posted.",
    text: "DMs changed what Lynn made. Separately, research shows followers help ads circulate.",
    evidence: "Interview Q9 · Abidin 2016"
  },
  {
    title: "Simplicity can be a decision.",
    text: "Lynn adjusted her editing after watching how new viewers responded.",
    evidence: "Interview Q10 · Cotter 2019"
  }
];
