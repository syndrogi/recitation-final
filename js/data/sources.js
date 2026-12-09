/* =====================================================================
   SHARED DATA — Project literature (14 sources)
   Owner: whole team. Edit text here, not inside components.
   Rules:
   - Annotations summarize our group's annotated bibliography
     (Slides A) and the user-provided project notes.
   - No direct quotes, page numbers or statistics unless someone has
     checked the original article. Use `needsCheck` to flag that.
   - Keep `sortKey` = first author's family name, for A–Z order.
   ===================================================================== */
window.BTF = window.BTF || {};
BTF.data = BTF.data || {};

BTF.data.sources = [
  {
    id: "abidin-2016",
    sortKey: "abidin 2016",
    short: "Abidin 2016",
    citation:
      "Abidin, Crystal. 2016. “Visibility Labour: Engaging with Influencers’ Fashion Brands and #OOTD Advertorial Campaigns on Instagram.” Media International Australia 161(1): 86–100.",
    url: "https://doi.org/10.1177/1329878X16665177",
    kind: "Journal article",
    topics: ["audience", "visibility"],
    annotation:
      "Introduces “visibility labour”: followers help an ad travel by liking, commenting, reposting and making their own posts. Advertising is no longer done only by the brand or the influencer.",
    howWeUseIt:
      "Our main research source for the idea that followers help circulate ads. This is a claim from the literature, not something our interview measured.",
    caseIds: ["case-audience"],
    roysFinalFour: true
  },
  {
    id: "audrezet-2020",
    sortKey: "audrezet 2020",
    short: "Audrezet et al. 2020",
    citation:
      "Audrezet, Alice, Gwarlann de Kerviler, and Julie Guidry Moulard. 2020. “Authenticity under Threat: When Social Media Influencers Need to Go Beyond Self-Presentation.” Journal of Business Research 117: 557–569.",
    url: "https://doi.org/10.1016/j.jbusres.2018.07.008",
    kind: "Journal article",
    topics: ["authenticity"],
    annotation:
      "Looks at the tension between appearing genuine to followers and taking part in brand partnerships, and how influencers manage that tension.",
    howWeUseIt:
      "Background for the tension between planning an ad and keeping it believable.",
    caseIds: ["case-production", "demo"]
  },
  {
    id: "banet-weiser-2012",
    sortKey: "banet-weiser 2012",
    short: "Banet-Weiser 2012",
    citation:
      "Banet-Weiser, Sarah. 2012. Authentic™: The Politics of Ambivalence in a Brand Culture. New York: New York University Press.",
    url: "https://nyupress.org/9780814787144/authentic/",
    kind: "Book",
    topics: ["identity", "authenticity"],
    annotation:
      "Shows how branding has spread beyond products into personal identity and self-expression, and how “being authentic” can itself become commercially valuable.",
    howWeUseIt:
      "Helps us ask whether an influencer ad sells only a product, or also an identity and a feeling of belonging.",
    caseIds: ["case-identity", "case-production"]
  },
  {
    id: "blackman-2014",
    sortKey: "blackman 2014",
    short: "Blackman 2014",
    citation:
      "Blackman, Shane. 2014. “Subculture Theory: An Historical and Contemporary Assessment of the Concept for Understanding Deviance.” Deviant Behavior 35(6): 496–512.",
    url: "https://doi.org/10.1080/01639625.2013.859049",
    kind: "Journal article",
    topics: [],
    annotation:
      "Reviews the history of subculture theory and how subcultures form identities and values in relation to mainstream culture.",
    howWeUseIt:
      "Background on subcultures and communities only. It does not study influencer advertising, so we do not use it as evidence about ads.",
    caseIds: []
  },
  {
    id: "cotter-2019",
    sortKey: "cotter 2019",
    short: "Cotter 2019",
    citation:
      "Cotter, Kelley. 2019. “Playing the Visibility Game: How Digital Influencers and Algorithms Negotiate Influence on Instagram.” New Media & Society 21(4): 895–913.",
    url: "https://doi.org/10.1177/1461444818815684",
    kind: "Journal article",
    topics: ["visibility"],
    annotation:
      "Describes how Instagram influencers try to understand and adapt to the platform’s rules for visibility — a “visibility game” — while trying to stay authentic.",
    howWeUseIt:
      "Helps explain why a creator might change her editing after watching how viewers respond. It does not tell us how any algorithm actually works.",
    caseIds: ["case-audience", "demo"]
  },
  {
    id: "duffy-2016",
    sortKey: "duffy 2016",
    short: "Duffy 2016",
    citation:
      "Duffy, Brooke Erin. 2016. “The Romance of Work: Gender and Aspirational Labour in the Digital Culture Industries.” International Journal of Cultural Studies 19(4): 441–457.",
    url: "https://doi.org/10.1177/1367877915572186",
    kind: "Journal article",
    topics: ["production"],
    annotation:
      "Studies “aspirational labour”: creative work done now in hope of a future reward, where pay and success are uneven and not guaranteed.",
    howWeUseIt:
      "Helps us see the work behind enjoyable-looking content. One difference: Lynn Kim is already paid for sponsored posts, so her case is not the same as the aspirational labour Duffy describes.",
    caseIds: ["case-production"],
    roysFinalFour: true
  },
  {
    id: "duffy-hund-2019",
    sortKey: "duffy 2019 hund",
    short: "Duffy & Hund 2019",
    citation:
      "Duffy, Brooke Erin, and Emily Hund. 2019. “Gendered Visibility on Social Media: Navigating Instagram’s Authenticity Bind.” International Journal of Communication 13: 4983–5002.",
    url: "https://ijoc.org/index.php/ijoc/article/view/11729",
    kind: "Journal article",
    topics: ["authenticity", "identity", "visibility"],
    annotation:
      "Describes an “authenticity bind”: creators are expected to seem relatable and real while also keeping a carefully built, marketable image. Visibility is not experienced equally across gender and identity.",
    howWeUseIt:
      "Connects the pressure to look natural with the pressure to stay marketable.",
    caseIds: ["case-identity", "demo"]
  },
  {
    id: "gross-2022",
    sortKey: "gross 2022",
    short: "Gross & von Wangenheim 2022",
    citation:
      "Gross, Jana, and Florian von Wangenheim. 2022. “Influencer Marketing on Instagram: Empirical Research on Social Media Engagement with Sponsored Posts.” Journal of Interactive Advertising 22(3): 289–310.",
    url: "https://doi.org/10.1080/15252019.2022.2123724",
    kind: "Journal article",
    topics: ["audience"],
    annotation:
      "An empirical study of how people engage with sponsored posts on Instagram compared with regular posts.",
    howWeUseIt:
      "Shows that sponsored posts are studied as part of everyday feed content. We do not report its specific results here because we have not re-checked them in the full text.",
    caseIds: ["case-audience"],
    needsCheck: true
  },
  {
    id: "khamis-2017",
    sortKey: "khamis 2017",
    short: "Khamis, Ang & Welling 2017",
    citation:
      "Khamis, Susie, Lawrence Ang, and Raymond Welling. 2017. “Self-Branding, ‘Micro-Celebrity’ and the Rise of Social Media Influencers.” Celebrity Studies 8(2): 191–208.",
    url: "https://doi.org/10.1080/19392397.2016.1218292",
    kind: "Journal article",
    topics: ["identity"],
    annotation:
      "Explains how influencers turn their everyday life, appearance, taste and personality into a recognizable personal brand that must be kept up over time.",
    howWeUseIt:
      "Our main source for “identity becomes a personal brand.” Our interview added that a recognizable identity can also become hard to change.",
    caseIds: ["case-identity", "demo"],
    roysFinalFour: true
  },
  {
    id: "lou-2022",
    sortKey: "lou 2022",
    short: "Lou 2022",
    citation:
      "Lou, Chen. 2022. “Social Media Influencers and Followers: Theorization of a Trans-Parasocial Relation and Explication of Its Implications for Influencer Advertising.” Journal of Advertising 51(1): 4–21.",
    url: "https://doi.org/10.1080/00913367.2021.1880345",
    kind: "Journal article",
    topics: ["audience"],
    annotation:
      "Offers a theory of the relationship between influencers and followers and what it means for influencer advertising.",
    howWeUseIt:
      "Theoretical background for why a recommendation from someone you follow can feel different from a traditional ad.",
    caseIds: ["case-audience"]
  },
  {
    id: "marwick-boyd-2011",
    sortKey: "marwick 2011",
    short: "Marwick & boyd 2011",
    citation:
      "Marwick, Alice, and danah boyd. 2011. “To See and Be Seen: Celebrity Practice on Twitter.” Convergence 17(2): 139–158.",
    url: "https://doi.org/10.1177/1354856510394539",
    kind: "Journal article",
    topics: ["identity", "audience"],
    annotation:
      "Shows how personal sharing and replying to fans can create a feeling of closeness between public figures and their audiences.",
    howWeUseIt:
      "Helps describe how messages between Lynn and her followers shape her content. Note: this is a study of Twitter, not Instagram.",
    caseIds: ["case-audience"],
    roysFinalFour: true
  },
  {
    id: "mohammadi-2026",
    sortKey: "mohammadi 2026",
    short: "Mohammadi 2026",
    citation:
      "Mohammadi, Marziyeh. 2026. “Nurse Influencers: The Digital Performance of Care, Professional Identity, and the Commodification of Empathy—An Integrative Narrative Review.” INQUIRY 63: 00469580261429017.",
    url: "https://doi.org/10.1177/00469580261429017",
    kind: "Journal article (review)",
    topics: ["identity"],
    annotation:
      "Reviews how nurse influencers perform their professional identity online, and how care and empathy can become commercial value.",
    howWeUseIt:
      "A comparison case for how a professional identity becomes content. Nurse influencers and beauty creators work in very different contexts.",
    caseIds: ["case-identity"]
  },
  {
    id: "roth-cohen-2025",
    sortKey: "roth-cohen 2025",
    short: "Roth-Cohen, Segev & Liu 2025",
    citation:
      "Roth-Cohen, Osnat, Sigal Segev, and Yu Liu. 2025. “The Effect of Non-Celebrity Influencers’ Perceived Authenticity on Social Media Advertising Outcomes.” International Journal of Advertising 44(6): 1017–1039.",
    url: "https://doi.org/10.1080/02650487.2024.2440251",
    kind: "Journal article",
    topics: ["authenticity", "audience"],
    annotation:
      "Studies how audiences judge the authenticity of non-celebrity influencers, considering things like expertise and connection to the brand.",
    howWeUseIt:
      "Shows that trust and credibility are treated as parts of an advertising strategy. We do not report its detailed findings until we re-check the full text.",
    caseIds: ["case-production"],
    needsCheck: true
  },
  {
    id: "seu-2023",
    sortKey: "seu 2023",
    short: "Seu 2023",
    citation:
      "Seu, Mindy, ed. 2023. Cyberfeminism Index. Inventory Press.",
    url: "https://cyberfeminismindex.com/",
    kind: "Edited index / archive",
    topics: [],
    annotation:
      "An archive of projects, texts and communities about technology, gender and identity, showing the internet as shaped by culture and politics.",
    howWeUseIt:
      "Background on internet culture, gender, community, access and exclusion. It does not study influencer advertising directly.",
    caseIds: []
  }
];

BTF.data.interviewSourceNote =
  "Primary research: Group 3. Interview with Lynn Kim, Q1–Q12. Unpublished interview collected for this project.";
