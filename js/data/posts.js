/* =====================================================================
   SHARED DATA — Posts shown in the feed
   1) BTF.data.demo   : the fictional post the visitor builds (2 choices)
   2) BTF.data.posts  : research cases
   ---------------------------------------------------------------------
   About the three cases
   - Each case is currently built from Lynn Kim's interview, because no
     public post has been verified yet (see CONTENT_GAPS.md).
   - `realPost` is the slot for a verified public post. Leave status
     "pending" until every field below is checked against the original.
     Never edit a real caption, hashtag or disclosure label.
     If the screen is rebuilt instead of embedded, set recreated: true
     (shown as “Recreated for analysis”).
   - Only describe a paid / gifted / affiliate relationship that the post
     itself (or a reliable source) confirms.
   ===================================================================== */
window.BTF = window.BTF || {};
BTF.data = BTF.data || {};

BTF.data.demo = {
  handle: "your.creator.demo",
  displayName: "You, as a demo creator",
  disclosure: "Paid partnership — fictional example",
  product: {
    brand: "Lull",
    name: "Daily Water Serum",
    note: "Lull is a made-up brand. The product and its description are fictional."
  },
  brief:
    "A skincare brand has paid you to post about its new serum. Make two quick choices, then publish to the demo feed.",
  /* Step 1 of the activity: a fictional message from a management agency
     (MCN), modelled on what Lynn Kim said an MCN sends (Interview Q3).
     No fee and no revision request — those come up in the analysis. */
  briefFrom: "Your agency manager",
  briefLines: [
    ["Brand", "Lull (fictional skincare brand)"],
    ["Product", "Daily Water Serum — light gel serum, 30 ml"],
    ["Post", "1 photo post on your feed"],
    ["Must include", "“Paid partnership” label and #ad"],
    ["Key point", "Light texture. Use it before sunscreen."]
  ],
  images: {
    polished: {
      label: "A polished product photo",
      hint: "Studio light. Clean background. The bottle is the star.",
      art: "polished",
      alt: "Illustration of a glass serum bottle with a black dropper, standing on a stone block against a smooth beige studio backdrop."
    },
    casual: {
      label: "A casual everyday photo",
      hint: "A bathroom shelf in morning light. The bottle sits next to a coffee mug.",
      art: "casual",
      alt: "Illustration of a bathroom counter in morning light: a serum bottle with its cap beside it, a coffee mug, a folded green towel and a small plant."
    }
  },
  captions: {
    direct: {
      label: "A direct product introduction",
      hint: "Say what it is, how to use it, where to find it.",
      text:
        "Meet Lull Daily Water Serum. A light gel serum in a 30 ml glass bottle. Use 2–3 drops after cleansing, before sunscreen. Find it on the Lull website.",
      tags: ["#LullPartner", "#ad", "#skincare"]
    },
    routine: {
      label: "A personal morning-routine caption",
      hint: "Tell a small story about your morning. The product is one part of it.",
      text:
        "7:10 am. Window open, coffee on, the slow part of my day. One step I’ve kept lately: a few drops of the Lull water serum before sunscreen. Nothing dramatic — just the part of the morning that feels like mine.",
      tags: ["#morningroutine", "#LullPartner", "#ad"]
    }
  }
};

const emptyRealPost = () => ({
  status: "pending",          // "pending" | "verified"
  creatorName: null,
  platform: null,
  originalUrl: null,
  publishedDate: null,        // only if visible on the original
  accessedDate: null,         // YYYY-MM-DD
  media: null,                // { type: "image"|"video", src, alt }
  caption: null,              // exact caption or a short marked excerpt
  sponsorshipEvidence: null,  // e.g. "Paid partnership label with ___"
  productTag: null,           // only if the post really tags a product
  recreated: false,
  observedDetails: [],
  interpretation: null,
  sourceIds: [],
  interviewSegmentIds: []
});

BTF.data.posts = [
  {
    id: "case-identity",
    kind: "case",
    number: "01",
    title: "When a brand wants the old you back",
    handle: "group3.casefile",
    displayName: "Case 01",
    lenses: ["identity", "authenticity"],
    caption:
      "A creator moves away from her “diligent student” image. Then a brand asks for that student image again.",
    basedOn: "Based on our interview with Lynn Kim (Q2, Q4). Not a real post.",
    art: { tone: "sand", keywords: ["student image", "new image", "brand request"] },
    realPost: emptyRealPost()
  },
  {
    id: "case-production",
    kind: "case",
    number: "02",
    title: "A casual skincare ad, step by step",
    handle: "group3.casefile",
    displayName: "Case 02",
    lenses: ["production", "authenticity"],
    caption:
      "A sponsored skincare video looks relaxed. Behind it: a plan, brand feedback, filming, an editor, and another review.",
    basedOn: "Based on our interview with Lynn Kim (Q3, Q7). Not a real post.",
    art: { tone: "rose", keywords: ["brief", "plan", "feedback", "film", "edit", "review", "post"] },
    realPost: emptyRealPost()
  },
  {
    id: "case-audience",
    kind: "case",
    number: "03",
    title: "Less editing, more opinions",
    handle: "group3.casefile",
    displayName: "Case 03",
    lenses: ["audience", "visibility"],
    caption:
      "Followers send DMs. New viewers watch the simpler videos. The creator changes what she makes and how she edits.",
    basedOn: "Based on our interview with Lynn Kim (Q9, Q10). Not a real post.",
    art: { tone: "sage", keywords: ["DMs", "less editing", "opinions"] },
    realPost: emptyRealPost()
  }
];
