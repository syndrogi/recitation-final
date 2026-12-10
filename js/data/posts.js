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
    "A skincare brand has paid you to post about its new serum. Make a few quick choices, then publish to the demo feed.",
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
  /* Step 2: photo + edit. Photos are AI-generated (Higgsfield) images of
     a FICTIONAL product. No real person; the hand shot shows no face. */
  images: {
    polished: {
      label: "Studio product shot",
      hint: "Clean background. The bottle is the star.",
      art: "polished",
      alt: "Photo of a frosted glass serum bottle labelled LULL with a black dropper, standing on a stone block against a smooth beige studio backdrop."
    },
    casual: {
      label: "Bathroom counter",
      hint: "Morning light, coffee mug, a bit messy.",
      art: "casual",
      alt: "Photo of a bathroom counter in morning light: a LULL serum bottle with its cap beside it, a coffee mug, a green towel and a small plant."
    },
    hand: {
      label: "In my hand",
      hint: "Your hand and the bottle. No face.",
      art: "hand",
      alt: "Close-up photo of a hand holding a LULL serum bottle, with a drop of gel on the back of the hand and a bright bedroom window behind."
    }
  },
  edits: {
    natural: { label: "No filter", hint: "Leave it as it is." },
    bright: { label: "Bright and soft", hint: "Lift the light, soften the colors." }
  },
  /* Step 3: caption + where the #ad goes. The "Paid partnership" label
     stays on in every version. */
  captions: {
    direct: {
      label: "Product facts",
      hint: "What it is, how to use it, where to find it.",
      text:
        "Meet Lull Daily Water Serum. A light gel serum in a 30 ml glass bottle. Use 2–3 drops after cleansing, before sunscreen. Find it on the Lull website.",
      tags: ["#LullPartner", "#skincare"]
    },
    routine: {
      label: "My morning routine",
      hint: "A small story. The product is one part of it.",
      text:
        "7:10 am. Window open, coffee on, the slow part of my day. One step I’ve kept lately: a few drops of the Lull water serum before sunscreen. Nothing dramatic — just the part of the morning that feels like mine.",
      tags: ["#morningroutine", "#LullPartner"]
    },
    honest: {
      label: "Honest review",
      hint: "What you like — and one thing you would change.",
      text:
        "Two weeks with the Lull water serum. It sinks in fast and sits well under sunscreen. One thing I’d change: the dropper is small, so it takes a few tries.",
      tags: ["#skincarereview", "#LullPartner"]
    }
  },
  adPlaces: {
    start: { label: "#ad at the start", hint: "People see it first." },
    end: { label: "#ad with the hashtags", hint: "It sits at the end." }
  },
  /* Step 4: one short note from the brand, sent through the agency
     (modelled on Interview Q3: the brand gives feedback, the creator revises). */
  feedback: {
    from: "Your agency manager",
    note: "The brand likes it! One request: please add “super light texture” to the caption.",
    options: {
      accept: { label: "Add their line", hint: "Change the caption the way the brand asked." },
      keep: { label: "Keep my words", hint: "Post it the way you wrote it." }
    },
    addedLine: "Super light texture, too."
  }
};

/* Builds the final caption from the visitor's choices.
   Older saved posts (image + caption only) still work. */
BTF.data.demoCompose = function (choice) {
  const D = BTF.data.demo;
  const c = choice || {};
  const cap = c.caption ? D.captions[c.caption] : null;
  if (!cap) return null;
  const text = cap.text + (c.feedback === "accept" ? " " + D.feedback.addedLine : "");
  const start = c.adPlace === "start";
  return {
    text: start ? "#ad " + text : text,
    tags: start ? cap.tags.slice() : cap.tags.concat(["#ad"])
  };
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
    photo: "assets/images/hf_20261210_175018_f9c48c2e-cdf7-4b32-826b-8e0573b49fd9.jpg",
    photoAlt: "AI-generated photo of a desk split in two: study notes, a laptop and a resume on one side, makeup and skincare on the other. No people.",
    title: "When a brand wants the old you back",
    handle: "group3.casefile",
    displayName: "Case 01",
    lenses: ["identity", "authenticity"],
    caption:
      "A creator moves away from her “diligent student” image. Then a brand asks for that student image again.",
    basedOn: "Based on our interview with Lynn Kim (Q2, Q4). Not a real post. AI-generated image, not Lynn’s photo.",
    art: { tone: "sand", keywords: ["student image", "new image", "brand request"] },
    realPost: emptyRealPost()
  },
  {
    id: "case-production",
    kind: "case",
    number: "02",
    photo: "assets/images/hf_20261210_175018_bfa9b5f0-5eaf-4c90-8930-c62a5ac545ac.jpg",
    photoAlt: "AI-generated photo of a bedroom set up for filming: a phone on a tripod with a ring light, a printed shot plan with sticky notes, and a laptop with a video editing timeline. No people.",
    title: "A casual skincare ad, step by step",
    handle: "group3.casefile",
    displayName: "Case 02",
    lenses: ["production", "authenticity"],
    caption:
      "A sponsored skincare video looks relaxed. Behind it: a plan, brand feedback, filming, an editor, and another review.",
    basedOn: "Based on our interview with Lynn Kim (Q3, Q7). Not a real post. AI-generated image, not Lynn’s photo.",
    art: { tone: "rose", keywords: ["brief", "plan", "feedback", "film", "edit", "review", "post"] },
    realPost: emptyRealPost()
  },
  {
    id: "case-audience",
    kind: "case",
    number: "03",
    photo: "assets/images/hf_20261210_175019_92245f71-6e4b-4230-9194-5fd3a52f9837.jpg",
    photoAlt: "AI-generated photo of a hand holding a phone full of message bubbles (unreadable), with a simple home filming spot behind it. No face.",
    title: "Less editing, more opinions",
    handle: "group3.casefile",
    displayName: "Case 03",
    lenses: ["audience", "visibility"],
    caption:
      "Followers send DMs. New viewers watch the simpler videos. The creator changes what she makes and how she edits.",
    basedOn: "Based on our interview with Lynn Kim (Q9, Q10). Not a real post. AI-generated image, not Lynn’s photo.",
    art: { tone: "sage", keywords: ["DMs", "less editing", "opinions"] },
    realPost: emptyRealPost()
  }
];
