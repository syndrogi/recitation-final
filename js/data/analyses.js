/* =====================================================================
   SHARED DATA — Analyses (one per post)
   Section order in the panel (fixed):
     1 observed        What you can see / What you chose / What Lynn described
     2 interpretation  What this suggests        (our group's reading)
     3 interview       Interview connection      (summaries, never quotes)
     4 course          Course connection         (course readings only)
     5 takeaway        Key takeaway              (one sentence)
   `sectionTopics` decides which lens chips jump to which section.
   The demo analysis is assembled from the visitor's choices using
   BTF.data.demoAnalysis below.
   ===================================================================== */
window.BTF = window.BTF || {};
BTF.data = BTF.data || {};

BTF.data.analyses = [
  {
    id: "an-identity",
    postId: "case-identity",
    topics: ["identity", "authenticity"],
    claim:
      "A creator’s public identity is designed — and once people recognize it, it can be hard to change.",
    observedLabel: "What Lynn described",
    observedDetails: [
      "Early on, Lynn presented herself as a hard-working college student who gave career and internship advice. (Q2)",
      "The image felt awkward because it did not match her real life, so she began moving toward beauty and daily-life content as a woman in her twenties. (Q2)",
      "Later, a brand asked her to bring back the student concept she was leaving. For an app ad far from her usual style, she had to adjust her tone. (Q4)",
      "She said she can turn down deals that clash strongly with her concept. (Q4)"
    ],
    interpretation: [
      "A personal brand is not only self-expression. It is something other people have already bought into. When Lynn changed, the old version still had value for a brand.",
      "So changing your public self is a redesign that has to be negotiated with others — not just a private decision."
    ],
    interviewSegmentIds: ["q2", "q4", "q8", "q1"],
    interviewNotes: {
      q8: "She tells her MCN ahead of time which collaborations she wants or does not want — one way to protect the image she is building.",
      q1: "As followers grew, making content started to feel like work and a responsibility, not only fun."
    },
    courseConnectionIds: ["cc-identity-ogata"],
    sourceIds: ["khamis-2017", "banet-weiser-2012", "duffy-hund-2019", "mohammadi-2026"],
    takeaway:
      "A personal brand is designed once, but it has to be maintained — and sometimes defended — every time a new deal arrives.",
    limitations: [
      "One creator’s account. We have not seen the brand’s brief or the final ad.",
      "No public post is attached to this case yet."
    ],
    sectionTopics: {
      observed: ["identity"],
      interpretation: ["identity", "authenticity"],
      interview: ["identity"],
      course: ["identity"]
    }
  },
  {
    id: "an-production",
    postId: "case-production",
    topics: ["production", "authenticity"],
    claim:
      "A relaxed-looking ad can be the end of a long process that involves several people.",
    observedLabel: "What Lynn described",
    observedDetails: [
      "For a skincare campaign, the MCN passed on the brand, product, schedule, platform and pay. (Q3)",
      "Lynn wrote a plan with narration, captions, subtitles and reference images. The brand gave feedback and she revised it. (Q3)",
      "She filmed, an editor edited, and the MCN and brand reviewed it again before it was posted. (Q3)"
    ],
    showFlow: true,
    interpretation: [
      "The casual look is not the absence of design. It is a design decision that more than one party approved.",
      "Planning does not automatically make the recommendation fake. Lynn’s own conditions for a credible sponsorship (Q7) show that a planned ad and a real preference can sit together."
    ],
    interviewSegmentIds: ["q3", "q7", "q11", "q5"],
    interviewNotes: {
      q7: "Her three conditions: the product fits her content, she recommended it before being paid, and she can mention what could be better.",
      q11: "She is learning to make ads feel more natural, and she also raised the problem of hiding sponsorship. We keep these two ideas separate.",
      q5: "When the MCN is in the middle, she cannot talk to the brand directly — the relationship is managed for her."
    },
    courseConnectionIds: ["cc-production-ukeles", "cc-authenticity-schulman"],
    sourceIds: ["duffy-2016", "audrezet-2020", "banet-weiser-2012", "roth-cohen-2025"],
    takeaway:
      "A post that looks unplanned can be one of the most planned things on the feed.",
    limitations: [
      "Her conditions describe how she tries to make a recommendation credible. They do not measure whether viewers trust it.",
      "We do not name the skincare brand because our notes mark it as uncertain.",
      "No public post is attached to this case yet."
    ],
    sectionTopics: {
      observed: ["production"],
      interpretation: ["production", "authenticity"],
      interview: ["authenticity"],
      course: ["production", "authenticity"]
    }
  },
  {
    id: "an-audience",
    postId: "case-audience",
    topics: ["audience", "visibility"],
    claim:
      "Followers and platforms shape a post before it is made — including how simple it looks.",
    observedLabel: "What Lynn described",
    observedDetails: [
      "Lynn gets more responses through DMs than public comments. (Q9)",
      "When followers said they liked videos where she shares her opinions, she made more of them. (Q9)",
      "She observed that less-edited videos were watched more by people who found her on their For You page without following her, and she changed her editing style. (Q10)"
    ],
    interpretation: [
      "Much of the audience’s influence is private. DMs shaped Lynn’s topics before anything was posted.",
      "“Simple” editing can be a choice made in response to what a creator sees on the platform. Showing less design is still design."
    ],
    interviewSegmentIds: ["q9", "q10", "q6", "q12"],
    interviewNotes: {
      q6: "She and people around her look for advice on YouTube or Instagram before buying cosmetics, and too many ads for one product can turn people off. This is her observation, not a survey.",
      q12: "She stressed short videos and creators in how people decide what to buy. She also said some people are put off when a brand sends PR packages to too many influencers."
    },
    courseConnectionIds: ["cc-audience-alftberg"],
    sourceIds: ["abidin-2016", "cotter-2019", "marwick-boyd-2011", "lou-2022", "gross-2022"],
    takeaway:
      "Part of the design is deciding how much design to show.",
    limitations: [
      "Lynn’s observation about views does not prove how the algorithm works.",
      "Some DMs are not the whole audience.",
      "That followers help ads spread is a claim from the literature (Abidin 2016), not from our interview.",
      "No public post is attached to this case yet."
    ],
    sectionTopics: {
      observed: ["audience", "visibility"],
      interpretation: ["audience", "visibility"],
      interview: ["audience"],
      course: ["audience", "visibility"]
    }
  }
];

/* ---------------------------------------------------------------------
   Demo analysis: one block per possible choice.
   `chose` is what actually happened in the activity.
   `research` links that choice to interview evidence (summary) and
   literature. It never claims to know how real viewers would react.
   --------------------------------------------------------------------- */
BTF.data.demoAnalysis = {
  transition: "Your post looks simple. Here are the choices behind it.",
  image: {
    polished: {
      chose: "You chose a polished product photo.",
      suggests:
        "The product is the center of the picture. It reads as an ad at first glance — the design is easy to see.",
      interviewId: "q3",
      research:
        "In our interview, Lynn Kim described planning reference images and having the brand review her plan before filming. In her process, what the product looks like on screen is something several people check.",
      sourceIds: ["gross-2022"],
      topics: ["production"]
    },
    casual: {
      chose: "You chose a casual image.",
      suggests:
        "The product sits inside an everyday scene. It looks less like an ad — but the mug, the light and the cap on the counter were all choices.",
      interviewId: "q10",
      research:
        "In our interview, Lynn Kim said she observed that her less-edited videos were watched more by people who found her on their For You page, and she adjusted her editing. That is her observation, not a rule of the algorithm.",
      sourceIds: ["cotter-2019", "duffy-hund-2019"],
      topics: ["visibility", "authenticity"]
    },
    hand: {
      chose: "You chose a photo of the bottle in your hand.",
      suggests:
        "A hand puts a real body in the ad without showing a face. It looks like someone already uses the product — the shot is set up to suggest that.",
      interviewId: "q7",
      research:
        "In our interview, Lynn Kim said a sponsorship feels more credible to her when it is a product she was already recommending before she was paid. A hand-held shot borrows the look of that everyday use.",
      sourceIds: ["khamis-2017", "marwick-boyd-2011"],
      topics: ["identity", "authenticity"]
    }
  },
  edit: {
    natural: {
      chose: "You posted it with no filter.",
      suggests: "Leaving the photo as it is can make the post feel closer to real life. Choosing not to edit is still a choice.",
      interviewId: "q10",
      research:
        "In our interview, Lynn Kim said she noticed new viewers watched her less-edited videos more, and she changed her editing. That is her observation, not a rule of the algorithm.",
      sourceIds: ["cotter-2019"],
      topics: ["visibility", "production"]
    },
    bright: {
      chose: "You brightened and softened the photo.",
      suggests: "The filter makes the scene look more finished. The design is easier to see.",
      interviewId: "q10",
      research:
        "In our interview, Lynn Kim said she once hired an editor who made very neat videos with many effects, then moved toward simpler editing. How finished a post looks is something creators adjust on purpose.",
      sourceIds: ["duffy-hund-2019"],
      topics: ["production", "visibility"]
    }
  },
  caption: {
    direct: {
      chose: "You introduced the product directly.",
      suggests:
        "The caption gives facts and steps. It is open about being an ad, and it leaves your own life out of it.",
      interviewId: "q7",
      research:
        "In our interview, Lynn Kim said that mentioning what could be improved — not only the good points — is one way she tries to keep sponsored content credible. She also said too many ads for one product can make people react badly (Q6).",
      sourceIds: ["audrezet-2020"],
      topics: ["authenticity", "audience"]
    },
    routine: {
      chose: "You introduced the product through a morning routine.",
      suggests:
        "The caption turns your morning into the setting for the product. Your personal life becomes part of the ad.",
      interviewId: "q7",
      research:
        "In our interview, Lynn Kim described product fit as one way she tries to keep sponsored content credible. She also said she is learning to make ads feel natural — and she separated that from hiding a sponsorship (Q11).",
      sourceIds: ["khamis-2017", "banet-weiser-2012"],
      topics: ["identity", "authenticity"]
    },
    honest: {
      chose: "You wrote an honest review with one downside.",
      suggests:
        "Naming a small problem makes the post sound fair. The downside is real, but choosing to include it is also part of the design.",
      interviewId: "q7",
      research:
        "In our interview, Lynn Kim said that talking about the good parts and also one thing to improve is one way she tries to keep a sponsored post credible. She said that part should not be too large.",
      sourceIds: ["audrezet-2020"],
      topics: ["authenticity", "audience"]
    }
  },
  adPlace: {
    start: {
      chose: "You put #ad at the start of the caption.",
      suggests: "Viewers learn it is an ad before they read the story."
    },
    end: {
      chose: "You put #ad at the end, with the other hashtags.",
      suggests: "The story comes first. The #ad is still there, but people reach it last."
    },
    interviewId: "q11",
    research:
      "In our interview, Lynn Kim said she is learning to make ads feel more natural, and she also named the problem of hiding that a post is sponsored. Where a label sits is one small place where those two ideas meet."
  },
  feedback: {
    accept: {
      chose: "You added the brand’s line to your caption.",
      suggests: "Part of “your” caption now comes from the brand. Viewers cannot see which words were whose."
    },
    keep: {
      chose: "You kept your own words.",
      suggests: "You protected your voice. In a real deal the brand might ask again, or the agency might step in."
    },
    interviewId: "q3",
    research:
      "In our interview, Lynn Kim described sending her plan to the brand, getting feedback, and revising before filming — and another review after editing. She also said she can turn down a deal that clashes strongly with her concept (Q4)."
  },
  disclosure:
    "The “Paid partnership” label stayed on. In this activity you could not remove it — a natural look and a hidden sponsorship are not the same thing.",
  skipped:
    "You made five choices in about a minute. The activity left out the slow parts on purpose. In the process Lynn Kim described (Q3), a post like this passes through these steps first:",
  courseConnectionIds: ["cc-production-ukeles"],
  takeaway: "Design does not end with the image. It also shapes the relationships around it.",
  limitations: [
    "Your choices are a record of this activity only. They tell us nothing about how real followers would react.",
    "Lynn Kim’s experience is one creator’s account. We use it for comparison, not as a rule.",
    "The brand and product are fictional. The photos are AI-generated (Higgsfield) and show no real person."
  ]
};
