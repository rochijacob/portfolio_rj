/* ============================================================
   CONTENT — edit copy here. Everything on the page comes from this object.
   `en` and `es` mirror each other. Books and writing are shared arrays.
   ============================================================ */
const content = {
  links: {
    email: "rochijacob@gmail.com",
    linkedin: "https://www.linkedin.com/in/rocio-jacob-7b72a4159/",
    github: "https://github.com/rochijacob",
    games: "https://github.com/rochijacob/python_games"
  },

  // Books Rocío chose to highlight. She does not want a note per book, so `note` stays empty.
  // `spine` evokes the look of a common edition's cover: colours, type and width (px). Approximations, not scans.
  // conviction ("high" | "medium" | "low") is only used by the Ledger site; leave "" until she sets it.
  books: [
    { title: "Shoe Dog", author: "Phil Knight", spine: { bg: "#111111", fg: "#ffffff", ac: "#f26522", font: "'Permanent Marker',cursive", w: 44, h: 228, up: 1 }, note: { en: "", es: "" }, url: "", conviction: "" },
    { title: "Sapiens", author: "Yuval Noah Harari", spine: { bg: "#f4f1ea", fg: "#1a1a1a", ac: "#c8102e", font: "'Playfair Display',Georgia,serif", w: 48, h: 236 }, note: { en: "", es: "" }, url: "", conviction: "" },
    { title: "Factfulness", author: "Hans Rosling", spine: { bg: "#f58220", fg: "#ffffff", ac: "#ffffff", font: "Anton,Impact,sans-serif", w: 40, h: 222, up: 1 }, note: { en: "", es: "" }, url: "", conviction: "" },
    { title: "Life 3.0", author: "Max Tegmark", spine: { bg: "#0b1b3a", fg: "#ffffff", ac: "#6fb1e0", font: "Oswald,'Arial Narrow',sans-serif", w: 42, h: 232, up: 1, wt: 300, ls: ".18em" }, note: { en: "", es: "" }, url: "", conviction: "" },
    { title: "Creativity, Inc.", author: "Ed Catmull", spine: { bg: "#c8102e", fg: "#ffffff", ac: "#111111", font: "Oswald,'Arial Narrow',sans-serif", w: 46, h: 236, up: 1, wt: 600 }, note: { en: "", es: "" }, url: "", conviction: "" },
    { title: "The Hard Thing About Hard Things", author: "Ben Horowitz", spine: { bg: "#1c1c1c", fg: "#ffffff", ac: "#2f80ed", font: "Anton,Impact,sans-serif", w: 50, h: 264, up: 1, fs: ".62rem" }, note: { en: "", es: "" }, url: "", conviction: "" },
    { title: "Brave New World", author: "Aldous Huxley", spine: { bg: "#e9dcc0", fg: "#1d3557", ac: "#d1495b", font: "'Playfair Display',Georgia,serif", w: 38, h: 238 }, note: { en: "", es: "" }, url: "", conviction: "" },
    { title: "Range", author: "David Epstein", spine: { bg: "#fafafa", fg: "#111111", ac: "#e63946", font: "Anton,Impact,sans-serif", w: 42, h: 226, up: 1 }, note: { en: "", es: "" }, url: "", conviction: "" },
    { title: "Outliers", author: "Malcolm Gladwell", spine: { bg: "#ffffff", fg: "#111111", ac: "#9aa3a8", font: "'Playfair Display',Georgia,serif", w: 40, h: 220 }, note: { en: "", es: "" }, url: "", conviction: "" },
    { title: "Fahrenheit 451", author: "Ray Bradbury", spine: { bg: "#d62818", fg: "#111111", ac: "#ffd23f", font: "Anton,Impact,sans-serif", w: 36, h: 226, up: 1 }, note: { en: "", es: "" }, url: "", conviction: "" }
  ],

  // Published posts, newest first. The post itself lives in src/posts/<slug>.mjs and is built by src/blog.mjs.
  writing: [
    { date: "2026-12", url: { en: "blog/vista.html", es: "blog/vista-es.html" },
      title: { en: "Vista is priced for US$72 oil", es: "El precio de Vista ya supone petróleo a US$72" },
      dek: { en: "Equity research: Vaca Muerta growth, normal-year earnings, the Argentina factor and scenarios.", es: "Análisis de acciones: el crecimiento en Vaca Muerta, las ganancias de un año normal, el factor Argentina y escenarios." } },
    { date: "2026-12", url: { en: "blog/uber.html", es: "blog/uber-es.html" },
      title: { en: "Uber is priced as if it stopped growing", es: "El mercado cotiza a Uber como si dejara de crecer" },
      dek: { en: "Equity research: business model, comps, DCF valuation and scenarios.", es: "Análisis de acciones: modelo de negocio, comparables, valuación por DCF y escenarios." } }
  ],

  en: {
    meta: { title: "Rocío Jacob | AI, Automation & Digital Products", desc: "I build digital products, process automations and AI agent prototypes. Explore my projects, experience and services in Buenos Aires and remotely." },
    name: "Rocío Jacob", role: "Product Engineer",
    oneLiner: "I'm Rocío. I turn manual operations into digital products and automated workflows.",
    pitch: "I turn manual operations into digital products and automated workflows.",
    heroPitch: "I build web products and automations that reduce manual work.",
    heroAccent: "that reduce manual work.",
    sub: "Project Manager & Business Partner in BI, Automation and AI. Ex-global consulting firm (corporate finance). Available for freelance projects.",
    location: "Buenos Aires, Argentina", remote: "Buenos Aires · Remote worldwide",
    status: "Open to freelance · Buenos Aires",
    cta: "Tell me about your project", contactCta: "Email me", ctaAlt: "Let's talk", mailSubject: "Project for Rocío",
    skip: "Skip to content", langLabel: "Language", themeLabel: "Toggle light / dark", portraitAlt: "Photo of Rocío Jacob",
    nav: { home: "Home", about: "About", work: "Work", experience: "Experience", skills: "Stack", books: "Books", writing: "Writing", contact: "Contact", play: "Playground", services: "Services" },
    h: { services: "What I offer", about: "About", work: "Selected work", experience: "Experience", skills: "Skills & stack", books: "Books", writing: "Writing", contact: "Work with me", finance: "The finance side", lab: "Lab", numbers: "In numbers" },
    about: [
      "I started coding in 2021, teaching myself HTML and JavaScript from books and the open web, then React and React Native with Expo. I have shipped five or more mobile apps, led a six-person team as a Project Manager, and moved into automation, AI agents and system design.",
      "I studied Business & Digital Business at Universidad de San Andrés (top 10%, exchange at IE University) and worked at a global consulting firm automating finance processes, so I speak both product and finance. Today I teach Corporate Finance, and in April 2027 I start a Master in Finance at UdeSA (class of 2028).",
      "I care as much about how a product feels as how it works. Design does not come at the end."
    ],
    stats: [
      { n: "500K+", l: "downloads of the app for Argentina's largest gym chain" },
      { n: "40K", l: "daily active users on that app" },
      { n: "15K+", l: "users on an event-ticketing SaaS, 5+ clients on three continents" },
      { n: "300+", l: "daily payments through a custom checkout" },
      { n: "6", l: "people led as Project Leader" },
      { n: "5+", l: "apps built with React Native + Expo" },
      { n: "10+", l: "clients served with Webflow builds" },
      { n: "100+", l: "final projects per submission cycle on the tracking system I built" }
    ],
    cases: [
      { code: "WK.01", line: "500K+ downloads and 40K people a day.", name: "Gym chain app", org: "Software studio", role: "Mobile development", impact: "500K+ downloads · 40K DAU",
        body: "Built and maintained the mobile app for Argentina's largest gym chain. I worked on performance, UX and production polish for an app used by 40K people daily.", tags: ["React Native", "Expo"] },
      { code: "WK.02", line: "Ticketing for 15K+ users on three continents.", name: "Event SaaS platform", org: "Software studio", role: "Project Leader", impact: "15K+ users · 5+ clients",
        body: "Led development of a platform for ticketing, access control and client relationships, used by music festivals and crypto events across America, Europe and Asia. I managed a team of six, handled 5+ client accounts directly, and set priorities and roadmap with clients and stakeholders.", tags: ["Project leadership", "Jira", "Roadmap", "React"] },
      { code: "WK.03", name: "High-volume checkout", org: "Software studio", role: "Senior Developer", impact: "300+ payments / day",
        body: "Designed and launched, as part of a team, a checkout with custom billing that processes 300+ payments a day. It was one of the first React integrations of Mercado Pago.", tags: ["React", "Mercado Pago", "Billing"] },
      { code: "WK.04", line: "From manual coordination to an automated flow.", name: "Final-project tracking", org: "A university", role: "Product & automation lead", impact: "100+ projects per cycle",
        body: "I lead the product and automation work for tracking student capstone projects and coordinating their defense committees. Alongside it, I drive automation, BI and AI projects for university operations.",
        steps: [
          { k: "Context", v: "Each submission cycle involves 100+ projects, with defense committees to coordinate within a window of a few days. Approvals arrived as system emails that someone logged by hand in a spreadsheet, and notices to students, mentors and committee members went out manually." },
          { k: "Problem", v: "That manual work was repetitive and error-prone, especially at peak times." },
          { k: "Decision", v: "· Establish one reliable source of data instead of relying on notification emails.<br>· Automate confirmations, data collection and committee scheduling in one workflow.<br>· Keep familiar tools as the interface for the team." },
          { k: "Result", v: "Implemented and in use: approvals, data collection, availability requests and scheduling now run through one coordinated flow." },
          { k: "Learning", v: "Define the source of truth before the tool." }
        ], tags: ["n8n", "Python", "Google Workspace", "AWS", "API design", "Backend"] },
      { code: "WK.05", name: "Finance process automation", org: "Global consulting firm", role: "Management Consultant Senior Analyst", impact: "Led the automation initiative",
        body: "I led a process-optimization initiative for the CFO & Enterprise Value practice, automating manual work with Excel and Power Automate. It was the part of consulting I enjoyed most. I also worked on an Anaplan implementation for a North American airline, run in Scrum with Jira.", tags: ["Power Automate", "Excel", "Anaplan", "Scrum"] }
    ],
    timeline: [
      { when: "Apr 2026 – present", org: "Universidad de San Andrés", role: "Project Manager & Business Partner · BI, Automation, AI", note: "Automation, BI and AI projects for university operations.", tags: ["API", "BI", "AI agents"] },
      { when: "Jun 2026 – present", org: "Universidad de San Andrés", role: "Tutorial instructor, Corporate Finance", note: "Part-time teaching assistant for Corporate Finance.", tags: ["Teaching", "Finance"] },
      { when: "Apr 2027 – 2028", org: "Universidad de San Andrés", kind: "edu", role: "Master in Finance (MFin), incoming", note: "Class of 2028.", tags: ["MFin"] },
      { when: "May 2025 – Mar 2026", org: "Accenture", role: "Management Consultant Senior Analyst", note: "Led a process-automation initiative for the CFO & Enterprise Value practice; Anaplan for a North American airline.", tags: ["Anaplan", "Scrum", "Power Automate"] },
      { when: "Nov 2023 – Apr 2025", org: "Muvinai", role: "Project Leader", note: "Event SaaS for 5+ clients on three continents; team of six.", tags: ["Jira", "Roadmap", "Clients"] },
      { when: "Mar 2021 – Oct 2023", org: "Muvinai", role: "Senior Developer", note: "Mobile apps and a checkout processing 300+ daily payments.", tags: ["React Native", "Expo", "React"] },
      { when: "Jan – May 2023", org: "IE University, Madrid", kind: "edu", role: "Exchange semester, BBA", note: "", tags: [] },
      { when: "Mar 2020 – Dec 2024", org: "Universidad de San Andrés", kind: "edu", role: "Licenciatura in Business Administration & Digital Business (undergraduate degree)", note: "GPA 8.6/10, top 10%, merit scholarship. TA in Data Architecture, Finance Club.", tags: [] }
    ],
    skills: [
      { code: "SK.01", name: "Build", items: ["React", "React Native", "Expo", "JavaScript / TypeScript", "HTML / CSS", "Node / Express", "Python", "SQL", "MongoDB", "Webflow"] },
      { code: "SK.02", name: "Cloud & systems", items: ["AWS", "API design", "System design", "Database design", "AI agents"] },
      { code: "SK.03", name: "Product & PM", items: ["Jira", "Scrum", "Roadmapping", "Stakeholder management", "Figma", "Notion"] },
      { code: "SK.04", name: "Finance & automation", items: ["n8n", "Power Automate", "BI", "Anaplan (certified)", "Excel modelling", "FP&A"] },
      { code: "SK.05", name: "Languages", items: ["Spanish (native)", "English (fluent, TOEFL iBT 110)"] }
    ],
    stackSentence: "I build with {React}, {React Native} and {Expo} in {TypeScript}, back it with {Node}, {Python}, {SQL} and {MongoDB} on {AWS}, and ship marketing sites in {Webflow}.",
    finance: [
      { k: "MFin", v: "Master in Finance at Universidad de San Andrés, starting April 2027, class of 2028." },
      { k: "Teaching", v: "University tutorial instructor for Corporate Finance since June 2026." },
      { k: "Consulting", v: "Finance process automation at a global firm until March 2026. Anaplan Model Builder certified." },
      { k: "Research", v: "I keep a structured equity-research process for long-term investing: business, financials, valuation, scorecard." },
      { k: "Roots", v: "Business & Digital Business at UdeSA, top 10%. Finance Club member." }
    ],
    services: [
      { code: "SV.01", name: "Automation & BI", sub: "Processes", body: "Your team repeats tasks across spreadsheets, email and disconnected systems.", deliv: "I deliver a working automation, a dashboard and documentation.", ideal: "Finance and operations teams, institutions." },
      { code: "SV.02", name: "AI agents", sub: "Internal processes", body: "Your team sorts requests and enters data by hand.", deliv: "I build a prototype that takes the first pass.", annotation: "A person reviews the uncertain cases.", ideal: "Teams with repetitive sorting, intake or reply work." },
      { code: "SV.03", name: "Web & product", sub: "With monthly support", body: "You need a website or app without managing the technical side.", deliv: "I build it, launch it and maintain it month to month.", ideal: "Businesses that need a web presence without an in-house technical team." }
    ],
    delivLabel: "Deliverable", idealLabel: "Ideal for",
    freelance: "I also manage each project. I work remotely with Argentina and Europe, with work authorization in the European Union.",
    svcLead: "You work directly with me, from the first conversation through launch.",
    careerNote: "From writing code to leading the team.",
    svcFacts: ["Project management included", "Remote · Argentina and Europe", "EU work authorization"],
    viewCase: "View case",
    industriesTitle: "Industries I've worked in", industries: ["Fitness", "Events & ticketing", "Higher education", "Corporate finance", "Airlines"],
    lab: [
      { name: "Python games", status: "Built", why: "How I learned Python: loops, state and collisions.", url: "https://github.com/rochijacob/python_games" },
      { name: "Dog-in-the-pool detector", status: "In progress", why: "Computer vision applied to a household problem." },
      { name: "Mental-health bot for an NGO", status: "Experimental", why: "AI with judgement and human supervision." }
    ],
    labIntro: "Things I build out of curiosity.",
    off: { t: "Off the clock", p: "I draw, DJ electronic music and take photos. The hard part is choosing which idea to finish first." },
    today: "I combine product engineering, operations and business thinking to build tools that save time and support better decisions.",
    flow: { h: "Approvals arrived by email. Now they follow one process.", p: "I built that at a university, and the team kept using Sheets and Gmail. Which of your processes is still manual?", before: "Before", after: "After", old: ["Approvals arrive by email", "Coordination is manual"], now: ["Source data", "Central data hub", "Sheets and Gmail, as before", "Confirmations and committees in one process"] },
    heroIntro: "I build the tool and run the project. Once it’s live, I watch how people use it and fix what gets in their way.",
    stories: {"WK.04":["Approvals arrived by email. I started by reading those notifications, then realized that reliable tracking meant going back to the underlying data.","I connected the workflow to the central data hub and kept Sheets and Gmail as the interface. The team kept its familiar tools; confirmations and committee scheduling now follow one coordinated process."],"WK.01":["I built and maintained the mobile app for a gym chain. With 40,000 people using it daily, my focus was speed and the details of using it in production.","My contribution was mobile development in React Native and Expo. The download count gives a sense of the product’s reach."],"WK.02":["Festivals needed to sell tickets and manage entry. I led a team of six building the platform.","I worked directly with client accounts and agreed roadmap priorities with them. The platform served events across the Americas, Europe and Asia."]},
    featured: {
      "WK.01": { title: "Gym chain app", summary: "Performance and UX for an app used every day.", number: "500K+", label: "downloads · 40K daily users" },
      "WK.02": { title: "Event platform", summary: "Ticket sales and access control across three continents.", number: "15K+", label: "users · 5+ clients" },
      "WK.04": { title: "Final-project tracking", summary: "From manual coordination to an automated workflow.", number: "100+", label: "projects per cycle" }
    },
    profile: [
      "I taught myself to code in 2021. Since then, I have built products, led projects and kept learning with each release.",
      "I build the product and understand the business behind it. I studied Business & Digital Business, worked in consulting, and I am a tutorial instructor in Corporate Finance at a university.",
      "I care as much about how a product feels as how it works. Design does not come at the end."
    ],
    approach: "How I approach a project", moreTitle: "More about me", expFold: "Experience and education",
    expDetails: "View roles and dates",
    educationSummary: "Business Administration & Digital Business at Universidad de San Andrés; exchange at IE University. Master in Finance at San Andrés starting April 2027.",
    caseCta: "Have something similar? Tell me about it", copy: "Copy email", copied: "Copied", copySuccess: "Email copied to clipboard.", copyError: "Could not copy. Select the email address below to copy it manually.", orLinkedin: "or message me on LinkedIn",
    think: { title: "How I think", intro: "The questions I ask on every project, in this order.", loop: "and back to the start",
      phases: { u: "Understand", b: "Build", l: "Learn" },
      steps: [
        { ph: "u", q: "What is really happening today?", s: "Understand the real situation.", ex: "Final projects: emails and spreadsheets by hand" },
        { ph: "u", q: "Which data can we rely on?", s: "A single source of data.", ex: "University: one central data hub" },
        { ph: "b", q: "Who uses it, and how?", s: "Design around their habits.", ex: "Web: the client edits through a CMS" },
        { ph: "b", q: "What can fail, and who supervises?", s: "Layers and human control.", ex: "Agents: permissions by role" },
        { ph: "l", q: "What did we learn?", s: "Measure and adjust.", ex: "Every case closes with a learning" }
      ] },
    expWork: "Work", expEdu: "Education",
    why: "Why work with me", menu: "Menu", workCols: { p: "Project", w: "When", i: "Result" },
    readCase: "Read the full case", svcMore: "Deliverable and who it is for", seeWork: "See the work", remoteNote: "Buenos Aires, remote work", moreWork: "More work",
    fact: { scale: "Scale", role: "Role", stack: "Stack", when: "When" },
    gotMind: "What could work better?", contactIntro: "Tell me how you handle it today.", reach: "Or write to me at",
    illo: "Architectural drawing of Buenos Aires: Kavanagh, Congress, the Obelisk, and Puente de la Mujer",
    cityHeight: "67.5 m",
    booksIntro: "I learn by reading books and then building something with what I read.",
    booksNote: "Hover or tap a spine.",
    booksList: "View list",
    writingIntro: "Notes on product, finance and what I am learning.",
    soon: "soon",
    contactTitle: "Have a product, a project or a process that needs an owner?",
    contactBody: "Tell me what you are building. I answer every email.",
    footer: { email: "Email", linkedin: "LinkedIn", github: "GitHub", rights: "© 2026 Rocío Jacob" },
    view: "View", close: "Close", open: "Open", repo: "Repository",
    /* J · Hero sketches (lab spike): options for the hero illustration if the skyline moves to the footer. */
    j: { title: "Hero sketches", lead: "If the Buenos Aires skyline closes the page, the hero needs its own drawing. Three options in the same line style.",
      opts: [
        { k: "Option 1", name: "The Obelisk, up close", why: "One landmark instead of four. It keeps Buenos Aires in the hero without repeating the footer.", note: "home base. I work remotely from here", alt: "Architectural drawing of the Obelisk of Buenos Aires with trees, people and a height dimension" },
        { k: "Option 2", name: "Downtown from above", why: "A street plan: 9 de Julio, the diagonals, the docks and the river. The city as a map, the skyline as the closing view.", note: "home base. I work remotely from here", alt: "Schematic street plan of downtown Buenos Aires seen from above, with the Obelisk marked" },
        { k: "Option 3", name: "The turntable", why: "Something of mine, drawn like a technical plan. More personal, less about the city.", note: "off the clock, I DJ", alt: "Technical drawing of a turntable seen from above" }
      ], foot: "And the skyline closes the page", schematic: "Schematic drawings, not to scale." },
    /* I · Charla (lab): conversational copy. Drafted by the agent from facts already on the site; pending Rocío's OK. */
    talk: {
      hello: "Hi, I'm Rocío.", tags: ["product", "operations", "business"],
      intro: "I turn the manual stuff (scattered spreadsheets, emails copied by hand, processes that live in someone's head) into products and automated flows. I taught myself to code in 2021 and haven't stopped since.",
      avail: "Taking freelance projects. Write to me by {email} or on {linkedin}. My {github}? Open too, if you're curious.",
      work: "Things I've built that people actually use", services: "Ways we can work together", about: "A bit more about me", books: "What I read, and then build with", contact: "Got a process that eats your week?",
      more: "Read more", less: "Close"
    },
    /* A · Article (lab draft, design skeleton). [COMPLETAR] marks what Rocío still has to write. */
    article: {
      back: "Back to the notebook", kicker: "Lab · draft", title: "Python games", dek: "How I learned Python: loops, state and collisions.",
      why: { h: "Why I made it", p: "[COMPLETAR] One or two sentences: what I wanted to learn, and why games instead of a course." },
      built: { h: "What I built", items: ["Pong (turtle)", "Flappy Bird (pygame)", "Frogger (turtle)", "A platformer (pygame, with a sprite sheet)", "Space Invaders (pygame)"], p: "[COMPLETAR] Which came first, which was hardest, how long it took." },
      problem: { h: "The interesting problem: collisions", p: "Every one of these games has to answer the same question many times a second: are these two things touching? The simplest answer treats each sprite as a rectangle.", own: "[COMPLETAR] How I solved it in my games, in my words." },
      demo: { label: "Drag the light square", hint: "Two rectangles overlap when they overlap on both axes.", hit: "Touching", miss: "Not touching", reset: "Reset" },
      codeNote: "Illustrative example, not copied from the repository.",
      learned: { h: "What I learned", p: "How I learned Python: loops, state and collisions." },
      redo: { h: "What I would do differently today", p: "[COMPLETAR]" },
      repo: "See the code on GitHub",
      box: "This article is a design skeleton. The game screenshots are left out on purpose: some sprites come from tutorials, not from me."
    },
    /* A · Notebook */
    a: {
      hero: "Hi, I'm Rocío. I'm a <a class=\"chip\" href=\"#work\">product engineer</a> in Buenos Aires. I turn manual operations into digital products and automated workflows. I taught myself to code in 2021 from <a class=\"chip\" href=\"#books\">books</a> and the open web. Since then I have built an app that 40K people open every day, led a team of six, and worked in <a class=\"chip\" href=\"#finance\">finance</a>. Now I am teaching Corporate Finance and getting ready for a Master in Finance (April 2027).",
      kicker: "A notebook, kept in public", cardNow: "Now", cardNowBody: "Building automation, BI and AI for a university. Teaching Corporate Finance. MFin starts April 2027.", cardReading: "Reading", cardReadingLink: "Books I've read",
      notes: { self: "self-taught, since 2021", here: "home base. I work remotely from here", big: "an app people opened every day", read: "I read first, then build", lab: "the draft is open", bye: "I answer every email" },
      split: ["I turn manual operations", "into digital products and automated workflows."],
      pick: "Picked from the notebook", readDraft: "Read the draft", nowTitle: "Now"
    },
    /* B · Dock */
    b: {
      man: { page: "ROCIO(1)", book: "Product Engineer's Manual", name: "NAME", synopsis: "SYNOPSIS", desc: "DESCRIPTION", options: "OPTIONS", examples: "EXAMPLES", play: "PLAYGROUND", files: "FILES", history: "HISTORY", see: "SEE ALSO",
        cmd: "rocio [--freelance] [--remote] <your-process>", reach: "Reach me by {email} or {linkedin}. Yes, both are open.", run: "run", stack: "stack", out: "result",
        critters: "Buenos Aires birds drawn with characters: a monk parakeet, a pigeon and an ovenbird on its mud nest.", updated: "Last updated" },
      playTitle: "Playground", playBody: "I learned Python by building small games. This is a tiny browser remake of that habit: a hop-through-the-gaps loop in plain canvas. The originals (pygame / turtle) are on my GitHub.",
      playHint: "Space, click or tap to hop", playScore: "Score", playBest: "Best", playStart: "Press to start", playOver: "Game over · press to retry", originals: "See the originals"
    },
    /* D · Ledger */
    d: {
      manifesto: "Software that feels obvious, numbers that hold up.",
      scroll: "scroll", ticker: "ROCI", exchange: "Buenos Aires · career index", since: "since 2021", chartTitle: "Career, charted",
      illustrative: "Index values and weights are illustrative: explicit creative choices, not measurements.",
      ranges: { y1: "1Y", y3: "3Y", max: "MAX" },
      milestones: [
        { t: 2021.2, v: 10, l: "2021 · Self-taught start, first shipped app" },
        { t: 2022.5, v: 30, l: "2022 · Gym app reaches 40K daily users" },
        { t: 2023.85, v: 48, l: "Nov 2023 · Project Leader, team of six" },
        { t: 2025.35, v: 62, l: "May 2025 · Consulting: finance process automation" },
        { t: 2026.28, v: 72, l: "Apr 2026 · PM & Business Partner at a university" },
        { t: 2026.45, v: 82, l: "Jun 2026 · Teaching Corporate Finance" },
        { t: 2026.87, v: 86, l: "Today · MFin starts April 2027" }
      ],
      storyTitle: "The story so far",
      story: [
        { h: "I started with books.", p: "In 2021 I taught myself HTML and JavaScript, then React and React Native with Expo.", href: "#books" },
        { h: "Then I shipped.", p: "An app for Argentina's largest gym chain with 500K+ downloads and 40K daily users, and a checkout that handles 300+ payments a day.", href: "#positions" },
        { h: "Then I led.", p: "Project Leader for a team of six on an event SaaS used by 15K+ people across three continents.", href: "#experience" },
        { h: "Then I automated.", p: "At a global consulting firm, what I enjoyed most was leading a process-automation initiative. Today I build automation, BI and AI for a university, and teach Corporate Finance.", href: "#holdings" }
      ],
      pairs: ["PRODUCT + FINANCE", "CODE + DESIGN", "BUILD + LEAD", "BOOKS + SHIPPING"],
      thesisTitle: "Thesis", thesisSub: "Why work with me",
      thesis: [
        { h: "I build the product and understand the business behind it.", p: "I write the code and I read the P&L. Few product people have worked inside a finance function; few finance people have shipped to 40K daily users." },
        { h: "Results, not claims.", p: "500K+ downloads, 300+ daily payments, 5+ clients on three continents, a team of six." },
        { h: "I learn fast and put it to work.", p: "I learn from books, build with what I read, and now I teach it: Corporate Finance at a university, with a Master in Finance starting in 2027." }
      ],
      holdingsTitle: "Holdings", holdingsSub: "Where my time is allocated",
      holdings: [
        { tk: "PRDE", name: "Product Engineering", w: 30, p: "React and React Native in production. The core position." },
        { tk: "PPMG", name: "Project & Product Mgmt", w: 25, p: "Six-person team, 5+ client accounts, roadmap to stakeholders." },
        { tk: "AUTO", name: "Automation & AI", w: 18, p: "Agents, BI and workflows. The growth position." },
        { tk: "FNCE", name: "Finance", w: 17, p: "Corporate Finance teaching, MFin 2028, Anaplan. Adding steadily." },
        { tk: "DSGN", name: "Design / UX", w: 10, p: "Small weight, applied to everything else." }
      ],
      cols: { ticker: "Ticker", holding: "Holding", weight: "Weight", thesis: "Thesis", position: "Position", entry: "Entry", impact: "Impact", conviction: "Conviction", title: "Title" },
      positionsTitle: "Track record", positionsSub: "Positions, entry and impact",
      booksTitle: "Reading portfolio", conviction: { high: "High", medium: "Medium", low: "Low" },
      talk: "Should we talk? We should talk."
    }
  },

  es: {
    meta: { title: "Rocío Jacob | IA, automatización y productos digitales", desc: "Desarrollo productos digitales, automatizaciones y prototipos con agentes de IA. Conocé mis proyectos, experiencia y servicios en Buenos Aires y en remoto." },
    name: "Rocío Jacob", role: "Ingeniera de producto",
    oneLiner: "Soy Rocío. Transformo procesos manuales en productos digitales y flujos automatizados.",
    pitch: "Transformo procesos manuales en productos digitales y flujos automatizados.",
    heroPitch: "Desarrollo productos web y automati\u00adzaciones para reducir el trabajo manual.",
    heroAccent: "para reducir el trabajo manual.",
    sub: "Project Manager & Business Partner en BI, Automatización e IA. Ex consultoría global en finanzas. Tomo proyectos freelance.",
    location: "Buenos Aires, Argentina", remote: "Buenos Aires · Remoto a todo el mundo",
    status: "Disponible para freelance · Buenos Aires",
    cta: "Contame tu proyecto", contactCta: "Escribime por mail", ctaAlt: "Hablemos", mailSubject: "Proyecto para Rocío",
    skip: "Ir al contenido", langLabel: "Idioma", themeLabel: "Cambiar modo claro / oscuro", portraitAlt: "Foto de Rocío Jacob",
    nav: { home: "Inicio", about: "Sobre mí", work: "Trabajo", experience: "Experiencia", skills: "Stack", books: "Libros", writing: "Escritos", contact: "Contacto", play: "Playground", services: "Servicios" },
    h: { services: "Servicios", about: "Sobre mí", work: "Proyectos destacados", experience: "Experiencia", skills: "Herramientas", books: "Libros", writing: "Escritos", contact: "Trabajemos juntos", finance: "El lado financiero", lab: "Lab", numbers: "En números" },
    about: [
      "Aprendí a programar sola en 2021, con libros y la web: primero HTML y JavaScript, después React y React Native. Publiqué más de cinco apps, lideré un equipo de seis y hoy trabajo en automatización, agentes de IA y diseño de sistemas.",
      "Soy Licenciada en Administración y Negocios Digitales por San Andrés (top 10%, intercambio en IE University). En una consultora global automaticé procesos de finanzas, así que hablo producto y finanzas. Doy clases de Finanzas Corporativas y en abril de 2027 empiezo la Maestría en Finanzas de UdeSA.",
      "Cuido cómo funciona un producto y cómo se siente al usarlo. El diseño no llega al final."
    ],
    stats: [
      { n: "500K+", l: "descargas de la app de la mayor cadena de gimnasios de Argentina" },
      { n: "40K", l: "usuarios activos por día" },
      { n: "15K+", l: "usuarios en una plataforma de venta de entradas, en tres continentes" },
      { n: "300+", l: "pagos por día en un checkout a medida" },
      { n: "6", l: "personas a cargo como Project Leader" },
      { n: "5+", l: "apps construidas con React Native + Expo" },
      { n: "10+", l: "clientes con sitios en Webflow" },
      { n: "100+", l: "trabajos finales por entrega en el sistema que construí" }
    ],
    cases: [
      { code: "WK.01", line: "Más de 500 mil descargas y 40 mil usuarios por día.", name: "App para una cadena de gimnasios", org: "Estudio de software", role: "Desarrollo móvil", impact: "500K+ descargas · 40K usuarios diarios",
        body: "Desarrollé y mantuve la app de la mayor cadena de gimnasios de Argentina. La usan decenas de miles de personas por día, así que el foco estuvo en la velocidad, la experiencia de uso y los detalles.", tags: ["React Native", "Expo"] },
      { code: "WK.02", line: "Venta y control de entradas para más de 15 mil usuarios en tres continentes.", name: "Plataforma SaaS de eventos", org: "Estudio de software", role: "Project Leader", impact: "15K+ usuarios · 5+ clientes",
        body: "Lideré el desarrollo de una plataforma de venta de entradas, control de accesos y relación con clientes, usada por festivales de música y eventos cripto en América, Europa y Asia. Coordiné un equipo de seis personas, manejé más de cinco cuentas de clientes y definí las prioridades y la hoja de ruta junto a ellos.", tags: ["Liderazgo de proyecto", "Jira", "Hoja de ruta", "React"] },
      { code: "WK.03", name: "Checkout de alto volumen", org: "Estudio de software", role: "Senior Developer", impact: "300+ pagos / día",
        body: "Diseñé y lancé en equipo un checkout con facturación a medida que procesa más de 300 pagos por día. Una de las primeras integraciones de Mercado Pago en React.", tags: ["React", "Mercado Pago", "Facturación"] },
      { code: "WK.04", line: "De la coordinación manual a un flujo automatizado.", name: "Seguimiento de trabajos finales", org: "Una universidad", role: "Líder de producto y automatización", impact: "Más de 100 trabajos por entrega",
        body: "Lidero el trabajo de producto y automatización para el seguimiento de trabajos finales de grado y la coordinación de mesas de defensa. En paralelo llevo adelante proyectos de automatización, BI e IA para la universidad.",
        steps: [
          { k: "Contexto", v: "Cada entrega suma más de 100 trabajos y hay que coordinar las mesas de defensa en pocos días. Las aprobaciones llegaban por mail y alguien las cargaba a mano en una planilla; los avisos a alumnos, mentores y jurados también salían a mano." },
          { k: "Problema", v: "Era un trabajo repetitivo y propenso a errores, sobre todo en las semanas de más entregas." },
          { k: "Decisión", v: "· Definir una fuente de datos confiable en lugar de depender de los mails de notificación.<br>· Automatizar confirmaciones, recolección de datos y coordinación de mesas en un mismo flujo.<br>· Mantener como interfaz las herramientas que el equipo ya usa." },
          { k: "Resultado", v: "Implementado y en uso: las aprobaciones, la recolección de datos, los pedidos de disponibilidad y el armado de mesas corren en un solo flujo coordinado." },
          { k: "Aprendizaje", v: "Definir la fuente de verdad antes que la herramienta." }
        ], tags: ["n8n", "Python", "Google Workspace", "AWS", "Diseño de APIs", "Backend"] },
      { code: "WK.05", name: "Automatización de procesos de finanzas", org: "Consultora global", role: "Management Consultant Senior Analyst", impact: "Lideré la iniciativa de automatización",
        body: "Lideré una iniciativa de optimización de procesos para la práctica de CFO & Enterprise Value: automaticé trabajo manual con Excel y Power Automate. Fue lo que más disfruté de la consultoría. También participé en una implementación de Anaplan para una aerolínea norteamericana, con Scrum y Jira.", tags: ["Power Automate", "Excel", "Anaplan", "Scrum"] }
    ],
    timeline: [
      { when: "Abr 2026 – presente", org: "Universidad de San Andrés", role: "Project Manager & Business Partner · BI, Automatización, IA", note: "Proyectos de automatización, BI e IA para operaciones universitarias.", tags: ["API", "BI", "Agentes de IA"] },
      { when: "Jun 2026 – presente", org: "Universidad de San Andrés", role: "Ayudante de cátedra, Finanzas Corporativas", note: "Clases de tutorial, part-time.", tags: ["Docencia", "Finanzas"] },
      { when: "Abr 2027 – 2028", org: "Universidad de San Andrés", kind: "edu", role: "Maestría en Finanzas (MFin), inicio en 2027", note: "Promoción 2028.", tags: ["MFin"] },
      { when: "May 2025 – Mar 2026", org: "Accenture", role: "Management Consultant Senior Analyst", note: "Lideré una iniciativa de automatización de procesos; Anaplan para una aerolínea.", tags: ["Anaplan", "Scrum", "Power Automate"] },
      { when: "Nov 2023 – Abr 2025", org: "Muvinai", role: "Project Leader", note: "SaaS de eventos para más de 5 clientes en tres continentes; equipo de seis.", tags: ["Jira", "Roadmap", "Clientes"] },
      { when: "Mar 2021 – Oct 2023", org: "Muvinai", role: "Senior Developer", note: "Apps móviles y un checkout que procesa más de 300 pagos diarios.", tags: ["React Native", "Expo", "React"] },
      { when: "Ene – May 2023", org: "IE University, Madrid", kind: "edu", role: "Semestre de intercambio, BBA", note: "", tags: [] },
      { when: "Mar 2020 – Dic 2024", org: "Universidad de San Andrés", kind: "edu", role: "Lic. en Administración de Empresas y Negocios Digitales", note: "Promedio 8,6/10, top 10%, beca al mérito. Ayudante en Arquitectura de Datos, Finance Club.", tags: [] }
    ],
    skills: [
      { code: "SK.01", name: "Desarrollo", items: ["React", "React Native", "Expo", "JavaScript / TypeScript", "HTML / CSS", "Node / Express", "Python", "SQL", "MongoDB", "Webflow"] },
      { code: "SK.02", name: "Cloud y sistemas", items: ["AWS", "Diseño de APIs", "Diseño de sistemas", "Diseño de bases de datos", "Agentes de IA"] },
      { code: "SK.03", name: "Producto y gestión", items: ["Jira", "Scrum", "Hojas de ruta", "Gestión de stakeholders", "Figma", "Notion"] },
      { code: "SK.04", name: "Finanzas y automatización", items: ["n8n", "Power Automate", "BI", "Anaplan (certificada)", "Modelos en Excel", "FP&A"] },
      { code: "SK.05", name: "Idiomas", items: ["Español (nativo)", "Inglés (fluido, TOEFL iBT 110)"] }
    ],
    stackSentence: "Construyo con {React}, {React Native} y {Expo} en {TypeScript}, lo respaldo con {Node}, {Python}, {SQL} y {MongoDB} sobre {AWS}, y publico sitios de marketing en {Webflow}.",
    finance: [
      { k: "MFin", v: "Maestría en Finanzas en la Universidad de San Andrés, desde abril de 2027, promoción 2028." },
      { k: "Docencia", v: "Ayudante de cátedra de Finanzas Corporativas desde junio de 2026." },
      { k: "Consultoría", v: "Automatización de procesos de finanzas en una firma global hasta marzo de 2026. Certificación Anaplan Model Builder." },
      { k: "Research", v: "Sostengo un proceso estructurado de equity research para invertir a largo plazo: negocio, estados financieros, valuación, scorecard." },
      { k: "Base", v: "Administración y Negocios Digitales en UdeSA, top 10%. Miembro del Finance Club." }
    ],
    services: [
      { code: "SV.01", name: "Automatización y BI", sub: "Procesos", body: "Tu equipo repite tareas entre planillas, mails y sistemas desconectados.", deliv: "Entrego una automatización en funcionamiento, un tablero y documentación.", ideal: "Finanzas, operaciones, instituciones." },
      { code: "SV.02", name: "Agentes de IA", sub: "Procesos internos", body: "Tu equipo clasifica pedidos y carga datos a mano.", deliv: "Desarrollo un prototipo que hace una primera pasada.", annotation: "Lo dudoso lo revisa una persona.", ideal: "Equipos con tareas repetitivas de clasificación, carga o respuesta." },
      { code: "SV.03", name: "Web y producto", sub: "Con soporte mensual", body: "Necesitás un sitio o una app sin ocuparte de la parte técnica.", deliv: "Lo desarrollo y publico, con mantenimiento mensual después del lanzamiento.", ideal: "Negocios que necesitan presencia web sin un equipo técnico propio." }
    ],
    delivLabel: "Entregable", idealLabel: "Ideal para",
    freelance: "También me ocupo de la gestión de cada proyecto. Trabajo de forma remota para Argentina y Europa, con autorización laboral en la Unión Europea.",
    svcLead: "Trabajás conmigo desde la primera conversación hasta la puesta en marcha.",
    careerNote: "Del código a liderar el equipo.",
    svcFacts: ["Gestión del proyecto incluida", "Remoto · Argentina y Europa", "Autorización laboral en la UE"],
    viewCase: "Ver caso",
    industriesTitle: "Rubros en los que trabajé", industries: ["Fitness", "Eventos y entradas", "Educación universitaria", "Finanzas corporativas", "Aerolíneas"],
    lab: [
      { name: "Juegos en Python", status: "Terminado", why: "Así aprendí Python: loops, estado y colisiones.", url: "https://github.com/rochijacob/python_games" },
      { name: "Detector de perros en la pileta", status: "En progreso", why: "Visión por computadora aplicada a un problema doméstico." },
      { name: "Bot de salud mental para una ONG", status: "Experimental", why: "IA con criterio y supervisión humana." }
    ],
    labIntro: "Cosas que armo por curiosidad.",
    off: { t: "Fuera del trabajo", p: "Dibujo, paso música electrónica y saco fotos. Mi mayor desafío es elegir qué idea termino primero." },
    today: "Combino ingeniería de producto, operaciones y negocio para construir herramientas que ahorran tiempo y mejoran decisiones.",
    flow: { h: "Las aprobaciones llegaban por mail. Ahora pasan por un solo circuito.", p: "Eso hice en una universidad, sin sacar al equipo de Sheets y Gmail. ¿Qué proceso tuyo sigue a mano?", before: "Antes", after: "Después", old: ["Las aprobaciones llegan por mail", "La coordinación es manual"], now: ["Datos de origen", "Repositorio central", "Sheets y Gmail, como siempre", "Confirmaciones y mesas en el mismo circuito"] },
    heroIntro: "Armo la herramienta y llevo el proyecto. Cuando sale, miro cómo se usa y arreglo lo que estorba.",
    stories: {"WK.04":["Las aprobaciones llegaban por mail. Empecé leyendo esos avisos, hasta que vi que el seguimiento necesitaba los datos de origen.","Conecté el flujo al repositorio central y mantuve Sheets y Gmail como interfaz. El equipo sigue trabajando ahí; las confirmaciones y la coordinación de mesas pasan por el mismo circuito."],"WK.01":["Desarrollé y mantuve la app móvil de una cadena de gimnasios. Con 40 mil personas usándola por día, trabajé sobre la velocidad y los detalles de uso en producción.","Mi aporte fue el desarrollo móvil en React Native y Expo. Las descargas dan una idea del tamaño del producto."],"WK.02":["Los festivales necesitaban vender entradas y controlar el acceso. Lideré el desarrollo de la plataforma con un equipo de seis personas.","Llevé las cuentas de los clientes directamente y definí con ellos qué entraba en la hoja de ruta. La plataforma se usó en eventos de América, Europa y Asia."]},
    featured: {
      "WK.01": { title: "App de gimnasios", summary: "Rendimiento y experiencia de uso para una app de todos los días.", number: "500K+", label: "descargas · 40K usuarios diarios" },
      "WK.02": { title: "Plataforma de eventos", summary: "Venta y control de entradas en tres continentes.", number: "15K+", label: "usuarios · 5+ clientes" },
      "WK.04": { title: "Seguimiento de trabajos finales", summary: "De la coordinación manual a un flujo automatizado.", number: "100+", label: "trabajos por entrega" }
    },
    profile: [
      "Aprendí a programar por mi cuenta en 2021. Desde entonces desarrollo productos, lidero proyectos y sigo aprendiendo con cada entrega.",
      "Construyo el producto y entiendo el negocio que hay detrás. Estudié Administración y Negocios Digitales, trabajé en consultoría y soy ayudante de cátedra de Finanzas Corporativas en una universidad.",
      "Cuido cómo funciona un producto y cómo se siente al usarlo. El diseño no llega al final."
    ],
    approach: "Cómo encaro un proyecto", moreTitle: "Más sobre mí", expFold: "Experiencia y formación",
    expDetails: "Ver roles y fechas",
    educationSummary: "Administración y Negocios Digitales en la Universidad de San Andrés; intercambio en IE University. Maestría en Finanzas en San Andrés desde abril de 2027.",
    caseCta: "¿Tenés algo parecido? Contámelo", copy: "Copiar mail", copied: "Copiado", copySuccess: "Mail copiado al portapapeles.", copyError: "No se pudo copiar. Seleccioná el mail de abajo para copiarlo manualmente.", orLinkedin: "o escribime por LinkedIn",
    think: { title: "Cómo pienso", intro: "Las preguntas que me hago en cada proyecto, en este orden.", loop: "y vuelta al inicio",
      phases: { u: "Entender", b: "Construir", l: "Aprender" },
      steps: [
        { ph: "u", q: "¿Qué pasa de verdad hoy?", s: "Entender la situación real.", ex: "Trabajos finales: mails y planillas a mano" },
        { ph: "u", q: "¿Qué datos podemos tomar como referencia?", s: "Una única fuente de datos.", ex: "Universidad: un repositorio central de datos" },
        { ph: "b", q: "¿Quién lo usa y cómo?", s: "Diseñar sobre sus hábitos.", ex: "Web: el cliente edita desde un CMS" },
        { ph: "b", q: "¿Qué puede fallar y quién supervisa?", s: "Capas y control humano.", ex: "Agentes: permisos por rol" },
        { ph: "l", q: "¿Qué aprendimos?", s: "Medir y ajustar.", ex: "Cada caso cierra con un aprendizaje" }
      ] },
    expWork: "Experiencia laboral", expEdu: "Formación",
    why: "Por qué trabajar conmigo", menu: "Menú", workCols: { p: "Proyecto", w: "Período", i: "Resultado" },
    readCase: "Leer el caso completo", svcMore: "Entregable y para quién", seeWork: "Ver proyectos", remoteNote: "Buenos Aires · Trabajo remoto", moreWork: "Otros proyectos",
    fact: { scale: "Escala", role: "Rol", stack: "Stack", when: "Cuándo" },
    gotMind: "¿Qué querés que funcione mejor?", contactIntro: "Contame cómo lo resolvés hoy.", reach: "O escribime a",
    illo: "Croquis arquitectónico de Buenos Aires: Kavanagh, Congreso, Obelisco y Puente de la Mujer",
    cityHeight: "67,5 m",
    booksIntro: "Aprendo leyendo y después pongo en práctica lo que leí.",
    booksNote: "Pasá el cursor o tocá un lomo.",
    booksList: "Ver lista",
    writingIntro: "Notas sobre producto, finanzas y lo que voy aprendiendo.",
    soon: "pronto",
    contactTitle: "¿Tenés un producto, un proyecto o un proceso que necesita dueña?",
    contactBody: "Contame en qué estás trabajando. Respondo todos los mails.",
    footer: { email: "Email", linkedin: "LinkedIn", github: "GitHub", rights: "© 2026 Rocío Jacob" },
    view: "Ver", close: "Cerrar", open: "Abrir", repo: "Repositorio",
    j: { title: "Bocetos de hero", lead: "Si el skyline de Buenos Aires cierra la página, el hero necesita su propio dibujo. Tres opciones con la misma línea.",
      opts: [
        { k: "Opción 1", name: "El Obelisco, de cerca", why: "Un solo hito en vez de cuatro. Buenos Aires sigue en el hero sin repetir el pie.", note: "mi base. Trabajo remoto desde acá", alt: "Croquis arquitectónico del Obelisco de Buenos Aires con árboles, personas y una cota de altura" },
        { k: "Opción 2", name: "El centro desde arriba", why: "Un plano de calles: la 9 de Julio, las diagonales, los diques y el río. La ciudad como mapa y el skyline como cierre.", note: "mi base. Trabajo remoto desde acá", alt: "Plano esquemático del centro de Buenos Aires visto desde arriba, con el Obelisco marcado" },
        { k: "Opción 3", name: "La bandeja", why: "Algo mío, dibujado como un plano técnico. Más personal, menos ciudad.", note: "fuera del trabajo, soy DJ", alt: "Dibujo técnico de una bandeja giradiscos vista desde arriba" }
      ], foot: "Y el skyline cierra la página", schematic: "Dibujos esquemáticos, no a escala." },
    talk: {
      hello: "Hola, soy Rocío.", tags: ["producto", "operaciones", "negocio"],
      intro: "Convierto lo manual (planillas sueltas, mails copiados a mano, procesos que viven en la cabeza de alguien) en productos y flujos automáticos. Aprendí a programar sola en 2021 y no paré.",
      avail: "Tomo proyectos freelance. Escribime por {email} o por {linkedin}. ¿Mi {github}? También está abierto, si tenés curiosidad.",
      work: "Cosas que hice y que la gente usa de verdad", services: "Cómo podemos trabajar juntos", about: "Un poco más sobre mí", books: "Lo que leo, y después pongo en práctica", contact: "¿Tenés un proceso que te come la semana?",
      more: "Leer más", less: "Cerrar"
    },
    article: {
      back: "Volver al cuaderno", kicker: "Lab · borrador", title: "Juegos en Python", dek: "Así aprendí Python: loops, estado y colisiones.",
      why: { h: "Por qué lo hice", p: "[COMPLETAR] Una o dos frases: qué quería aprender y por qué con juegos y no con un curso." },
      built: { h: "Qué construí", items: ["Pong (turtle)", "Flappy Bird (pygame)", "Frogger (turtle)", "Un plataformas (pygame, con hoja de sprites)", "Space Invaders (pygame)"], p: "[COMPLETAR] Cuál fue el primero, cuál el más difícil, cuánto tiempo llevó." },
      problem: { h: "El problema interesante: colisiones", p: "Todos estos juegos tienen que responder la misma pregunta muchas veces por segundo: ¿estas dos cosas se tocan? La respuesta más simple trata a cada sprite como un rectángulo.", own: "[COMPLETAR] Cómo lo resolví en mis juegos, con mis palabras." },
      demo: { label: "Arrastrá el cuadrado claro", hint: "Dos rectángulos se tocan cuando se superponen en los dos ejes.", hit: "Se tocan", miss: "No se tocan", reset: "Reiniciar" },
      codeNote: "Ejemplo ilustrativo, no copiado del repositorio.",
      learned: { h: "Qué aprendí", p: "Así aprendí Python: loops, estado y colisiones." },
      redo: { h: "Qué haría distinto hoy", p: "[COMPLETAR]" },
      repo: "Ver el código en GitHub",
      box: "Este artículo es un esqueleto de diseño. Las capturas de los juegos quedan afuera a propósito: algunos sprites vienen de tutoriales, no son míos."
    },
    a: {
      hero: "Hola, soy Rocío, <a class=\"chip\" href=\"#work\">product engineer</a> en Buenos Aires. Transformo procesos manuales en productos digitales y flujos automatizados. Aprendí a programar sola en 2021, con <a class=\"chip\" href=\"#books\">libros</a> y la web. Desde entonces hice una app que 40 mil personas abren todos los días, lideré un equipo de seis y trabajé en <a class=\"chip\" href=\"#finance\">finanzas</a>. Hoy doy clases de Finanzas Corporativas y en abril de 2027 empiezo una Maestría en Finanzas.",
      kicker: "Un cuaderno abierto", cardNow: "Ahora", cardNowBody: "Automatización, BI e IA para una universidad. Dando Finanzas Corporativas. El MFin arranca en abril de 2027.", cardReading: "Leyendo", cardReadingLink: "Libros que leí",
      notes: { self: "autodidacta, desde 2021", here: "mi base. Trabajo remoto desde acá", big: "una app que la gente abría todos los días", read: "primero leo, después construyo", lab: "el borrador está abierto", bye: "respondo todos los mails" },
      split: ["Transformo procesos manuales", "en productos digitales y flujos automatizados."],
      pick: "Elegido del cuaderno", readDraft: "Leer el borrador", nowTitle: "Ahora"
    },
    b: {
      man: { page: "ROCIO(1)", book: "Manual de una ingeniera de producto", name: "NOMBRE", synopsis: "SINOPSIS", desc: "DESCRIPCIÓN", options: "OPCIONES", examples: "EJEMPLOS", play: "PLAYGROUND", files: "ARCHIVOS", history: "HISTORIA", see: "VER TAMBIÉN",
        cmd: "rocio [--freelance] [--remoto] <tu-proceso>", reach: "Escribime por {email} o por {linkedin}. Sí, los dos están abiertos.", run: "correr", stack: "stack", out: "resultado",
        critters: "Pájaros de Buenos Aires dibujados con caracteres: una cotorra, una paloma y un hornero sobre su nido de barro.", updated: "Última actualización" },
      playTitle: "Playground", playBody: "Aprendí Python haciendo juegos chicos. Esta es una versión mínima de esa costumbre, hecha para el navegador: un loop de saltar entre huecos en canvas puro. Los originales (pygame / turtle) están en mi GitHub.",
      playHint: "Espacio, clic o toque para saltar", playScore: "Puntos", playBest: "Récord", playStart: "Tocá para empezar", playOver: "Fin del juego · tocá para reintentar", originals: "Ver los originales"
    },
    d: {
      manifesto: "Software que se siente obvio, números que se sostienen.",
      scroll: "seguí bajando", ticker: "ROCI", exchange: "Buenos Aires · índice de carrera", since: "desde 2021", chartTitle: "La carrera, en un gráfico",
      illustrative: "Los valores del índice y las ponderaciones son ilustrativos: decisiones creativas explícitas, no mediciones.",
      ranges: { y1: "1A", y3: "3A", max: "MÁX" },
      milestones: [
        { t: 2021.2, v: 10, l: "2021 · Inicio autodidacta, primera app publicada" },
        { t: 2022.5, v: 30, l: "2022 · La app de gimnasios llega a 40K usuarios diarios" },
        { t: 2023.85, v: 48, l: "Nov 2023 · Project Leader, equipo de seis" },
        { t: 2025.35, v: 62, l: "May 2025 · Consultoría: automatización de procesos de finanzas" },
        { t: 2026.28, v: 72, l: "Abr 2026 · PM & Business Partner en una universidad" },
        { t: 2026.45, v: 82, l: "Jun 2026 · Docente de Finanzas Corporativas" },
        { t: 2026.87, v: 86, l: "Hoy · El MFin arranca en abril de 2027" }
      ],
      storyTitle: "La historia hasta acá",
      story: [
        { h: "Empecé con libros.", p: "En 2021 aprendí sola HTML y JavaScript; después, React y React Native.", href: "#books" },
        { h: "Después lancé productos.", p: "Una app para la mayor cadena de gimnasios de Argentina (500K+ descargas, 40K usuarios por día) y un checkout con más de 300 pagos diarios.", href: "#positions" },
        { h: "Después lideré equipos.", p: "Project Leader de un equipo de seis en un SaaS de eventos con más de 15K usuarios en tres continentes.", href: "#experience" },
        { h: "Después automaticé procesos.", p: "En una consultora global lideré una iniciativa de automatización de procesos. Hoy desarrollo automatización, BI e IA para una universidad y doy clases de Finanzas Corporativas.", href: "#holdings" }
      ],
      pairs: ["PRODUCTO + FINANZAS", "CÓDIGO + DISEÑO", "DESARROLLO + LIDERAZGO", "LECTURA + PRÁCTICA"],
      thesisTitle: "Tesis", thesisSub: "Por qué trabajar conmigo",
      thesis: [
        { h: "Construyo el producto y entiendo el negocio que hay detrás.", p: "Escribo el código y leo el estado de resultados. Poca gente de producto trabajó dentro de un área de finanzas, y poca gente de finanzas lanzó un producto que usan 40 mil personas por día." },
        { h: "Resultados, no promesas.", p: "Más de 500 mil descargas, más de 300 pagos por día, clientes en tres continentes y un equipo de seis personas." },
        { h: "Aprendo, aplico y enseño.", p: "Leo, pongo en práctica lo que leo y ahora también lo enseño: doy clases de Finanzas Corporativas y en 2027 empiezo la Maestría en Finanzas." }
      ],
      holdingsTitle: "Tenencias", holdingsSub: "Dónde está asignado mi tiempo",
      holdings: [
        { tk: "PRDE", name: "Ingeniería de producto", w: 30, p: "React y React Native en producción. La posición central." },
        { tk: "PPMG", name: "Gestión de proyecto y producto", w: 25, p: "Equipo de seis, más de 5 cuentas, roadmap ante stakeholders." },
        { tk: "AUTO", name: "Automatización e IA", w: 18, p: "Agentes, BI y flujos. La posición de crecimiento." },
        { tk: "FNCE", name: "Finanzas", w: 17, p: "Docencia en Finanzas Corporativas, MFin 2028, Anaplan. Sumando de a poco." },
        { tk: "DSGN", name: "Diseño / UX", w: 10, p: "Poco peso, aplicado a todo lo demás." }
      ],
      cols: { ticker: "Ticker", holding: "Tenencia", weight: "Peso", thesis: "Tesis", position: "Posición", entry: "Entrada", impact: "Impacto", conviction: "Convicción", title: "Título" },
      positionsTitle: "Track record", positionsSub: "Posiciones, entrada e impacto",
      booksTitle: "Cartera de lectura", conviction: { high: "Alta", medium: "Media", low: "Baja" },
      talk: "¿Hablamos? Hablemos."
    }
  }
};

/* ============================================================
   CORE — language, helpers. Each site defines render(t, lang).
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const L = content.links;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
let lang = (() => {
  const pageLanguage = document.documentElement.dataset.pageLanguage;
  if (pageLanguage === "en" || pageLanguage === "es") return pageLanguage;
  const s = store.get("rj-lang");
  if (s === "en" || s === "es") return s;
  return (navigator.language || "en").toLowerCase().startsWith("es") ? "es" : "en";
})();
const T = () => content[lang];
const mailto = () => `mailto:${L.email}?subject=${encodeURIComponent(T().mailSubject)}`;
const ext = 'target="_blank" rel="noopener"';
const fmtDate = d => {
  const [y, m] = d.split("-").map(Number);
  const s = new Date(y, m - 1, 1).toLocaleDateString(lang === "es" ? "es-AR" : "en-US", { month: "short", year: "numeric" });
  return s.replace(".", "");
};
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let io;
function reveal() {
  if (io) io.disconnect();
  const els = $$(".rv");
  if (reduced || !("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  els.forEach(e => io.observe(e));
}
function langToggle(cls = "") {
  return `<span class="lang ${cls}" role="group" aria-label="${esc(T().langLabel)}">` +
    ["en", "es"].map(l => `<button type="button" data-lang="${l}" aria-pressed="${l === lang}">${l.toUpperCase()}</button>`).join('<span aria-hidden="true">|</span>') + `</span>`;
}
function footerLinks() {
  const f = T().footer;
  return `<a href="mailto:${L.email}">${f.email}</a><a href="${L.linkedin}" ${ext}>${f.linkedin}</a><a href="${L.github}" ${ext}>${f.github}</a>`;
}
function portrait() {
  return `<span class="portrait"><span aria-hidden="true">RJ</span><img src="profile.jpg" alt="${esc(T().portraitAlt)}" width="96" height="96" onload="this.previousElementSibling.style.visibility='hidden';this.parentNode.classList.add('ok')" onerror="this.parentNode.classList.add('err');this.remove()"></span>`;
}
const caseBody = c => c.body + (c.steps ? "<br><br>" + c.steps.map(x => `<b>${x.k}.</b> ${x.v}`).join("<br>") : "");
const svcBody = s => s.body + (s.deliv ? `<br><b>${T().delivLabel}:</b> ${s.deliv}` : "") + (s.ideal ? `<br><b>${T().idealLabel}:</b> ${s.ideal}` : "");
/* Experience split in two groups: work first, then education. */
document.head.insertAdjacentHTML("beforeend", "<style>.exh{display:block!important;font-weight:600;padding:26px 0 10px!important;border:0!important;margin:0}.exh:first-child{padding-top:0!important}</style>");
const expSplit = (t, row, tag = "li", cls = "") => [[t.expWork, t.timeline.filter(e => e.kind !== "edu")], [t.expEdu, t.timeline.filter(e => e.kind === "edu")]]
  .map(([label, list]) => `<${tag} class="exh ${cls}">${label}</${tag}>` + list.map(row).join("")).join("");
const labMeta = l => (l.status ? l.status + " · " : "") + l.why;
const labName = l => l.url ? `<a href="${l.url}" ${ext}>${l.name}</a>` : l.name;
/* Original pixel-art mascot (a generic pink cat) and a small equalizer. Decorative only. */
const PINK = "#e56b9a";
/* Pick the mascot here: "cat" (the original), "walk" (panther walking) or "sit" (panther sitting). */
const MASCOT = "cat";
const MASCOTS = {
  cat: ["..........X..X", "X.........XXXX", "X.........XoXo", "X.........XXXX", ".X..XXXXXXXXX.", "..XXXXXXXXXXX.", "...XXXXXXXXXX.", "...XXXXXXXXX..", "...X..X..X.X..", "...X..X..X.X.."],
  walk: ["................X.X.", "...............XXXXX", "X..............XoXXX", "X....XXXXXXXXXXXXXX.", ".X..XXXXXXXXXXXXXX..", "..XXXXXXXXXXXXXXX...", "....XXXXXXXXXXXXX...", "....XX.XX....XX.XX..", "....X..X.....X..X...", "...XX.XX....XX.XX..."],
  sit: ["..X...X.....", "..XXXXX.....", "..XoXoX.....", "..XXXXX.....", "...XXX......", "..XXXXX.....", "..XXXXXX....", ".XXXXXXX....", ".XXXXXXX...X", ".XXXXXXXX..X", ".XXXXXXXX..X", ".XX.XXXXX.X.", ".XX.XXXXXXX.", "XXX.XXX....."]
};
const CAT = MASCOTS[MASCOT];
/* Second walking frame for the cat: legs together. Alternating it with CAT reads as steps. */
const CAT_STEP = [...MASCOTS.cat.slice(0, 8), "....XX....XX..", "....XX....XX.."];
const pixelCat = (px = 4, grid = CAT) => `<svg width="${grid[0].length * px}" height="${grid.length * px}" viewBox="0 0 ${grid[0].length} ${grid.length}" shape-rendering="crispEdges" aria-hidden="true">` +
  grid.map((r, j) => [...r].map((c, i) => c === "." ? "" : `<rect x="${i}" y="${j}" width="1" height="1" fill="${c === "o" ? "#003049" : PINK}"/>`).join("")).join("") + `</svg>`;
document.head.insertAdjacentHTML("beforeend", `<style>.eq{display:inline-flex;gap:2px;align-items:flex-end;height:14px;margin-right:8px}.eq i{width:3px;height:14px;background:${PINK};transform-origin:bottom;animation:eq .9s ease-in-out infinite alternate}.eq i:nth-child(2){animation-delay:-.3s}.eq i:nth-child(3){animation-delay:-.6s}.eq i:nth-child(4){animation-delay:-.15s}@keyframes eq{from{transform:scaleY(.2)}to{transform:scaleY(1)}}@media(prefers-reduced-motion:reduce){.eq i{animation:none;transform:scaleY(.6)}}</style>`);
const offClock = () => `<p class="off"><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><b>${T().off.t}.</b> ${T().off.p}</p>`;
/* Books as slim spines, each styled after its cover. Hover or tap to read title and author. */
document.head.insertAdjacentHTML("beforeend", `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Oswald:wght@300;600&family=Permanent+Marker&family=Playfair+Display:wght@700&display=swap"><style>
.spines{display:flex;align-items:flex-end;gap:5px;overflow-x:auto;padding:26px 6px 0}
.spines.shelf{border-bottom:8px solid var(--shelf,var(--ink))}
.spn{flex:0 0 auto;padding:12px 0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:10px;border-radius:2px;transform-origin:bottom center;box-shadow:2px 4px 10px rgba(0,0,0,.2),inset 3px 0 0 rgba(255,255,255,.14),inset -3px 0 0 rgba(0,0,0,.16);transition:transform .25s cubic-bezier(.2,.8,.2,1)}
.spn:nth-child(4n+2){transform:rotate(-1.6deg)}.spn:nth-child(5n+4){transform:rotate(1.2deg)}
.spn:hover,.spn:focus-visible,.spn[aria-pressed=true]{transform:translateY(-12px)}
.spn i{flex:0 0 auto;width:60%;height:5px;background:var(--ac)}
.spn span{writing-mode:vertical-rl;display:flex;align-items:center;gap:14px;min-height:0;white-space:nowrap;overflow:hidden}
.spn b{font-weight:inherit;line-height:1}
.spn em{font:400 .62rem/1 system-ui,sans-serif;font-style:normal;letter-spacing:.08em;text-transform:uppercase;opacity:.85}
.spines>.cat{margin-left:auto;align-self:flex-end;line-height:0;padding-left:14px}
.spcap{min-height:1.6em;margin:14px 0 0}
</style>`);
let openBook = -1;
const spineCap = () => openBook < 0 ? T().booksNote : `${esc(content.books[openBook].title)} · ${esc(content.books[openBook].author)}`;
const bookShelf = (shelf = false) => `<div class="spines${shelf ? " shelf" : ""}">${content.books.map((b, i) => { const p = b.spine; return `<button type="button" class="spn" data-spine="${i}" aria-pressed="${i === openBook}" aria-label="${esc(b.title)}, ${esc(b.author)}" style="width:${p.w}px;height:${p.h}px;--book-height:${p.h}px;--book-font:${p.fs || ".95rem"};background:${p.bg};color:${p.fg};--ac:${p.ac};font-family:${p.font};font-weight:${p.wt || 400};font-size:${p.fs || ".95rem"};letter-spacing:${p.ls || ".02em"}${p.up ? ";text-transform:uppercase" : ""}"><i></i><span><b>${esc(b.title)}</b><em>${esc(b.author.split(" ").pop())}</em></span><i></i></button>`; }).join("")}${shelf ? `<span class="cat">${pixelCat(5)}</span>` : ""}</div><p class="spcap" id="spcap" aria-live="polite">${spineCap()}</p>`;
function pickSpine(i) {
  openBook = i; $$("[data-spine]").forEach(x => x.setAttribute("aria-pressed", +x.dataset.spine === i));
  const c = $("#spcap"); if (c) c.textContent = spineCap().replace(/&amp;/g, "&");
}
document.addEventListener("click", e => { const d = e.target.closest("[data-spine]"); if (d) pickSpine(+d.dataset.spine); });
document.addEventListener("mouseover", e => { const d = e.target.closest("[data-spine]"); if (d && +d.dataset.spine !== openBook) pickSpine(+d.dataset.spine); });
document.addEventListener("focusin", e => { const d = e.target.closest("[data-spine]"); if (d && +d.dataset.spine !== openBook) pickSpine(+d.dataset.spine); });
function apply() {
  const expanded = $$("details[id][open]").map(e => e.id);
  document.documentElement.lang = lang;
  document.title = T().meta.title;
  const m = $('meta[name="description"]'); if (m) m.content = T().meta.desc;
  render(T(), lang);
  expanded.forEach(id => { const e = document.getElementById(id); if (e?.tagName === "DETAILS") e.open = true; });
  reveal();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-lang]");
  if (!b || b.dataset.lang === lang) return;
  lang = b.dataset.lang; store.set("rj-lang", lang);
  /* Prerendered pages use real links (for crawlers and no-JS). With JS, switch in place and only
     update the address, so the page never reloads. */
  if (b.matches("a[href]")) {
    e.preventDefault();
    document.documentElement.dataset.pageLanguage = lang;
    try { history.replaceState(null, "", b.getAttribute("href") + location.search + location.hash); } catch (err) {}
  }
  swap(() => {
    const y = scrollY; apply(); scrollTo(0, y);
    const again = $(`[data-lang="${lang}"]`) || $("[data-lang]"); if (again) again.focus();
  });
});
/* Re-render behind a short cross-fade where the browser supports view transitions, so a language
   change does not snap. Without support, or with reduced motion, it runs straight away. */
function swap(fn) { if (!reduced && document.startViewTransition) document.startViewTransition(fn); else fn(); }
/* Text selection as a pink highlighter stroke (the mascot's pink), on every direction. */
document.head.insertAdjacentHTML("beforeend", `<style>::selection{background:color-mix(in srgb,${PINK} 42%,transparent);color:inherit}::view-transition-old(root),::view-transition-new(root){animation-duration:.26s}</style>`);
/* Every <details> opens and closes with a height animation instead of snapping. */
document.addEventListener("click", e => {
  const s = e.target.closest("summary"), d = s && s.parentNode;
  if (!d || d.tagName !== "DETAILS" || reduced || !d.animate) return;
  e.preventDefault();
  const closing = d._anim ? !d._closing : d.open, from = d.offsetHeight;
  if (d._anim) { d._anim.onfinish = null; d._anim.cancel(); }
  d.open = true;
  const cs = getComputedStyle(d), shut = s.getBoundingClientRect().bottom - d.getBoundingClientRect().top + parseFloat(cs.paddingBottom) + parseFloat(cs.borderBottomWidth);
  d.style.height = ""; const full = d.offsetHeight;
  d._closing = closing; d.style.overflow = "hidden";
  d._anim = d.animate({ height: [from + "px", (closing ? shut : full) + "px"] }, { duration: 340, easing: "cubic-bezier(.22,.7,.2,1)" });
  d._anim.onfinish = () => { if (closing) d.open = false; d.style.overflow = ""; d._anim = null; };
});

/* Buenos Aires sketch, shared by A, D and H. Each site styles .city with its own variables. */
/* A composed architectural elevation, not a geographic or to-scale survey.
   Each landmark has its own clear silhouette; details stay inside its facade. */
const city = alt => {
  const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");
  // Narrow paired jambs read as windows, with equal margins on every facade.
  const windows = (x, y, w, h, cols, rows) => repeat(cols, i => repeat(rows, j => {
    const cx = x + w * (i + .5) / cols, cy = y + h * (j + .5) / rows;
    return `M${cx - 1.6} ${cy - 2.5}v5h3.2v-5`;
  }));
  const block = (x, w, top, cols, rows) => `<path d="M${x} 222V${top}h${w}v${222 - top}M${x - 2} ${top + 5}h${w + 4}"/><path class="detail" d="${windows(x + 5, top + 11, w - 10, 202 - top, cols, rows)}"/>`;
  const tree = x => `M${x} 222v-17m0 7l-5-5m5 2l5-6M${x - 12} 204c-6-5-3-12 2-13-1-9 12-13 17-6 9-1 13 11 6 16 0 7-8 11-13 6-4 3-9 2-12-3Z`;
  const person = x => `<circle cx="${x}" cy="211" r="1.5"/><path d="M${x} 214v4m-2 4 2-4 2 4m-5-6 3-2 3 2"/>`;
  const kavanaghWindows = [
    [179, 151, 18, 61, 2, 7], [275, 151, 18, 61, 2, 7],
    [204, 114, 18, 98, 2, 11], [250, 114, 18, 98, 2, 11],
    [228, 57, 16, 155, 2, 17]
  ].map(args => windows(...args)).join("");
  return `<svg class="city" viewBox="0 0 1200 274" role="img" aria-label="${esc(alt)}">
<g class="context">
  ${block(40, 43, 174, 3, 3)}${block(94, 49, 134, 4, 6)}
  ${block(691, 38, 155, 3, 4)}${block(742, 43, 117, 3, 8)}${block(797, 30, 169, 2, 3)}
  ${block(1137, 37, 180, 3, 2)}
</g>
<!-- Kavanagh: recessed wings, a continuous central shaft and roof terraces. -->
<g>
  <path class="wash" d="M244 48h6v58h24v38h25v78h-55Z"/>
  <path class="outline" d="M173 222V144h25v-38h24V48h7V29h14v19h7v58h24v38h25v78"/>
  <path class="detail" d="M198 144v78m24-174v174m28-116v116m24-78v78M173 149h25m0-38h24m28 0h24m0 38h25M222 53h28M229 35h14M232 29v-5h8v5M226 217h20v5${kavanaghWindows}"/>
</g>
<!-- Congreso: lantern, ribbed dome, drum, pediment, paired columns, steps. -->
<g>
  <path class="wash" d="M450 87c20 10 29 26 30 49h-30ZM455 180h19v32h-19Z"/>
  <path class="outline" d="M356 216V173h49v-9h12v-25h-5v-4h7c0-22 12-40 26-48v-9h10v9c14 8 26 26 26 48h7v4h-5v25h12v9h49v43"/>
  <path d="M443 78v-7q7-9 14 0v7M450 66v-9M417 139h66M417 164h66M405 173l45-20 45 20M405 178h90M356 178h49m90 0h49M352 216h196m-200 3h204m-204 3h204"/>
  <path class="detail" d="M450 87c-8 12-13 28-13 48m13-48c8 12 13 28 13 48m-13-48v48M419 135h62M425 143v15m8-15v15m9-15v9m16-9v9m9-9v15m8-15v15M417 171l33-14 33 14M356 211h49m90 0h49${repeat(6, i => `M${413 + i * 14} 182v30m4-30v30m-5-30h6m-6 30h6`)}${windows(362, 183, 37, 23, 3, 1)}${windows(501, 183, 37, 23, 3, 1)}"/>
</g>
<!-- Obelisco: two faces, a quiet dimension and a stepped plinth. -->
<g>
  <path class="wash" d="M600 35l5 20 9 161h-14Z"/>
  <path class="outline" d="M586 216l9-161 5-20 5 20 9 161ZM582 222v-6h36v6"/>
  <path class="detail" d="M600 35v181M595 55h10M596 203v9h5v-9ZM597 69v6m6-6v6M577 222h46"/>
  <path class="guide axis" d="M600 19v10m0 198v9"/>
  <path class="guide" d="M618 35h22m-17 187h17M635 35v187M632 38l6-6m-6 193 6-6"/>
  <text x="649" y="130" text-anchor="middle" transform="rotate(-90 649 130)">${esc(T().cityHeight)}</text>
</g>
<!-- Puente de la Mujer: tapered mast and an ordered fan of stays. -->
<g>
  <path class="wash" d="M975 212l87-113-78 113Z"/>
  <path class="outline" d="M854 212h264v5H854M975 212l87-113-78 113M976 217l3 12h9l3-12"/>
  <path class="detail" d="${repeat(9, i => `M${870 + i * 12} 208L1058 104`)}M854 208h264${repeat(27, i => `M${858 + i * 10} 208v4`)}"/>
</g>
<g class="context">
  <path d="${tree(319)}${tree(666)}${tree(840)}M339 222v-25h7m-7 2h7M562 222v-23h6m-6 2h6"/>
  ${person(335)}${person(554)}${person(1102)}
  <path d="M17 222h836m267 0h64M26 226h803M867 231h80m58 0h110M888 238h171"/>
  <path class="detail" d="${repeat(54, i => `M${32 + i * 15} 227l-4 5`)}"/>
</g>
<g class="guide"><path d="M236 229v12m214-12v12m150-2v2m384-6v6"/></g>
<g text-anchor="middle">
  <text x="236" y="257">KAVANAGH</text><text x="450" y="257">CONGRESO</text>
  <text x="600" y="257">OBELISCO</text><text x="984" y="257">PUENTE DE LA MUJER</text>
</g>
</svg>`;
};

/* The Obelisk up close, same line language as the skyline. Shared by H (hero) and J. Styled via .sk. */
const obelisk = alt => {
  const g = 400, rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const tree = (x, g) => `M${x} ${g}v-20m0 8l-6-6m6 2l6-7M${x - 14} ${g - 22}c-7-6-3-14 3-15-1-11 14-15 20-7 10-1 15 13 7 19 0 8-9 13-15 7-5 3-11 2-15-4Z`;
  const person = (x, g) => `<circle cx="${x}" cy="${g - 13}" r="1.8"/><path d="M${x} ${g - 10}v5m-2.5 5 2.5-5 2.5 5m-6-8 3.5-2 3.5 2"/>`;
  return `<svg class="sk" viewBox="0 0 420 450" role="img" aria-label="${esc(alt)}">
<g class="context">
  <path d="M18 ${g}V300h46v100M24 306h34M74 ${g}V258h40v142M70 264h48M306 ${g}V270h42v130M302 276h50M360 ${g}V318h42v82M356 324h50"/>
  <path class="detail" d="${rep(3, i => rep(5, j => `M${28 + i * 12} ${316 + j * 16}v6h4v-6`))}${rep(3, i => rep(8, j => `M${82 + i * 11} ${272 + j * 15}v6h4v-6`))}${rep(3, i => rep(7, j => `M${314 + i * 12} ${284 + j * 15}v6h4v-6`))}${rep(3, i => rep(4, j => `M${368 + i * 12} ${332 + j * 15}v6h4v-6`))}"/>
</g>
<path class="wash" d="M210 40l13 44 9 296h-22Z"/>
<path class="outline" d="M188 380l9-296 13-44 13 44 9 296ZM176 392v-12h68v12M166 ${g}v-8h88v8"/>
<path class="detail" d="M210 40v340M197 84h26M205 110v10h10v-10ZM204 352v28h12v-28ZM176 386h68"/>
<path d="M120 ${g}v-14h40v14M260 ${g}v-14h40v14"/><text x="140" y="${g - 4}" text-anchor="middle">B</text><text x="280" y="${g - 4}" text-anchor="middle">A</text>
<g class="context"><path d="${tree(96, g)}${tree(330, g)}M56 ${g}v-34h9m-9 3h9M372 ${g}v-34h-9m9 3h-9"/>${person(150, g)}${person(268, g)}${person(292, g)}</g>
<path d="M6 ${g}h408"/><path class="detail" d="${rep(26, i => `M${14 + i * 15.5} ${g + 5}l-5 7`)}"/>
<g class="guide"><path d="M244 40h28m-28 360h28M264 40v360M260 44l8-8m-8 368 8-8"/></g>
<text x="278" y="220" text-anchor="middle" transform="rotate(-90 278 220)">${esc(T().cityHeight)}</text>
<text x="210" y="432" text-anchor="middle">OBELISCO · AV. 9 DE JULIO</text>
</svg>`; };
