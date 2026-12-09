/* =====================================================================
   SHARED DATA — Course readings (Introduction to Design Studies)
   Kept SEPARATE from project literature (sources.js).
   status:
     "listed"  = named as a course reading in our group's research slides
     "confirm" = named by the team from memory; exact assigned text/excerpt
                 not yet checked. Shown to visitors as “Being confirmed”.
   Each connection = course idea → what we saw in the case → our reading.
   `idea` is written as a QUESTION or a broad direction, never as a quote
   or as the author's own claim about influencers.
   ===================================================================== */
window.BTF = window.BTF || {};
BTF.data = BTF.data || {};

BTF.data.courseReadings = [
  {
    id: "ogata",
    author: "Amy Ogata",
    title: "Designing Childhood",
    status: "listed",
    lens: "identity"
  },
  {
    id: "alftberg",
    author: "Åsa Alftberg",
    title: "New Objects, Old Age",
    status: "listed",
    lens: "audience"
  },
  {
    id: "ukeles",
    author: "Mierle Laderman Ukeles",
    title: "Manifesto for Maintenance Art",
    status: "confirm",
    lens: "production"
  },
  {
    id: "schulman",
    author: "Michael Schulman",
    title: "Course reading on counterculture and commerce (exact title being confirmed)",
    status: "confirm",
    lens: "authenticity"
  },
  {
    id: "marx",
    author: "Karl Marx",
    title: "The commodity (assigned edition and excerpt being confirmed)",
    status: "confirm",
    lens: null
  },
  {
    id: "mcluhan",
    author: "Marshall McLuhan",
    title: "“The medium is the message.” (used for our format choice)",
    status: "listed",
    lens: null
  }
];

BTF.data.courseConnections = [
  {
    id: "cc-identity-ogata",
    readingId: "ogata",
    lens: "identity",
    idea:
      "How does design shape what we expect a certain group of people to be?",
    observation:
      "A brand asked Lynn to return to the “diligent student” image she was leaving behind (Interview Q2, Q4).",
    interpretation:
      "Our reading: a brand brief can work like a designed object. It carries an idea of who the creator should be, and it can hold an identity in place after the person has moved on.",
    note: "This is our group’s application. Ogata does not write about influencers."
  },
  {
    id: "cc-production-ukeles",
    readingId: "ukeles",
    lens: "production",
    idea:
      "Why is the repeated work of keeping things going so often invisible next to the finished result?",
    observation:
      "Lynn’s sponsored post passed through planning, brand feedback, revisions, editing and another review before it was posted (Interview Q3).",
    interpretation:
      "Our reading: the revisions and reviews behind a post are a kind of maintenance work. The feed shows the result and hides the upkeep.",
    note:
      "Comparing editing and revision to maintenance is our group’s application. We are still confirming the exact assigned text."
  },
  {
    id: "cc-authenticity-schulman",
    readingId: "schulman",
    lens: "authenticity",
    idea:
      "How can an image that looks independent and personal become connected to commercial value?",
    observation:
      "A morning-routine caption makes a paid post look like a private moment.",
    interpretation:
      "Our reading: the personal tone is part of what is being sold. This does not make it fake, but it does make it designed.",
    note:
      "Being confirmed: we have not yet checked the exact title and excerpt of this reading, so we keep this connection short.",
    pending: true
  },
  {
    id: "cc-audience-alftberg",
    readingId: "alftberg",
    lens: "audience",
    idea:
      "How does the meaning of a product or technology change with the people who use it every day?",
    observation:
      "Followers’ messages about liking her opinions led Lynn to make more opinion videos (Interview Q9).",
    interpretation:
      "Our reading: a creator’s content is not finished when it is posted. Its direction keeps changing through how followers respond to it.",
    note: "This is our group’s application. Alftberg does not write about influencers."
  },
  {
    id: "cc-commodity-marx",
    readingId: "marx",
    lens: null,
    idea:
      "What happens when something personal starts to have exchange value?",
    observation:
      "A creator’s daily routine, taste and credibility become part of what a brand pays for.",
    interpretation:
      "Our reading: in influencer advertising, a person’s image and trust can take on commercial value.",
    note:
      "Being confirmed: the assigned edition and excerpt. This is only our group’s application of the idea.",
    pending: true
  }
];

/* Visibility has no confirmed course reading yet. We say so openly
   instead of attaching an unrelated reading. */
BTF.data.visibilityCourseNote =
  "We have not yet found a course reading that fits Visibility closely, so we connect this lens to our project research (Cotter 2019; Abidin 2016) instead.";
