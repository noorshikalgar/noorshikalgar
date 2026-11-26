/*
 * Everything the page shows lives in this file.
 * Edit it, save, reload. No build step.
 *
 * Lines marked TODO are placeholders waiting for real details.
 * Fields that take HTML say so; everything else is plain text.
 */
window.SITE = {
  name: "Noormohammed Shikalgar",
  first: "Noormohammed", // the big name in the hero
  short: "Noor",         // "You can call me Noor."
  role: "Senior Software Engineer · UI · Angular",
  location: "India",
  timezone: "Asia/Kolkata",
  careerStartYear: 2019,

  // HTML allowed. One string per paragraph.
  intro: [
    "I'm a <b>Senior Software Engineer on the UI team at Resilinc</b>, building front ends in Angular. I care about the parts people touch and the parts they never see: the server it runs on, the pipeline that ships it, and the logs when it breaks.",
    "It started with C in college, then Java, then HTML, CSS and JavaScript. Java led me to Android, Android to Node.js, and Node to Angular, where I've stayed. The best part of the job is still the moment a stubborn bug finally gives up.",
    "Outside work I build the tools I want to use, and I read about <b>how the tech we rely on got started</b>."
  ],

  // Flip `open` to true when you are taking work again.
  availability: {
    open: false,
    label: "Busy full time",
    note: "Not taking new work right now.",
    title: "Busy, full time.",
    body: "Sorry, I'm not taking on new work at the moment. When that changes, this line will say so. Happy to talk Angular, Linux, or the history of the semicolon any time, though.",
    openLabel: "Open to new work",
    openNote: "Taking on select projects.",
    openTitle: "Open to work.",
    openBody: "I have room for something new. If you are building something interesting, I would love to hear about it."
  },

  links: {
    github: "https://github.com/noorshikalgar",
    linkedin: "https://www.linkedin.com/in/noormohammed-shikalgar-42bb68105/",
    x: "https://twitter.com/Noormohammed_Sh",
    email: "noor.shikalgar03@gmail.com", // shown publicly; set to "" to hide
    resume: "" // e.g. "assets/resume.pdf". Left empty, the button stays hidden.
  },

  githubUser: "noorshikalgar",

  /*
   * Knowledge, sorted by the year each tool was born.
   * area: frontend | backend | mobile | devops | linux
   * level: daily | solid | working | learning
   * Adjust levels to taste.
   */
  knowledge: [
    { year: 1969, name: "UNIX & the shell", area: "linux", level: "daily",
      origin: "Ken Thompson and Dennis Ritchie at Bell Labs, on a spare PDP-7.",
      use: "zsh, pipes, sed, awk, grep. Every day." },
    { year: 1972, name: "C", area: "backend", level: "working",
      origin: "Dennis Ritchie at Bell Labs, so UNIX could be rewritten in something better than assembly.",
      use: "Where I started, in college. Pointers taught me how memory really works." },
    { year: 1983, name: "TCP/IP", area: "devops", level: "working",
      origin: "ARPANET switched over on 1 January 1983, the internet's birthday.",
      use: "DNS, ports, firewalls, debugging with curl and dig." },
    { year: 1991, name: "Linux", area: "linux", level: "solid",
      origin: "Linus Torvalds called it \"just a hobby, won't be big and professional.\"",
      use: "Debian and Ubuntu servers, systemd, ssh, journalctl." },
    { year: 1991, name: "HTML", area: "frontend", level: "daily",
      origin: "Tim Berners-Lee at CERN. The first website went public in August 1991.",
      use: "Semantic markup and accessibility first." },
    { year: 1991, name: "Python", area: "backend", level: "working",
      origin: "Guido van Rossum started it over the 1989 Christmas break.",
      use: "Scripts, automation, AI agents." },
    { year: 1995, name: "JavaScript", area: "frontend", level: "daily",
      origin: "Brendan Eich wrote the first version in ten days at Netscape.",
      use: "Everything in the browser, and a lot outside it." },
    { year: 1995, name: "Java", area: "backend", level: "working",
      origin: "James Gosling's team at Sun. It began as Oak, a language for set-top boxes.",
      use: "My second language, and the road into Android." },
    { year: 1996, name: "CSS", area: "frontend", level: "daily",
      origin: "Proposed by Håkon Wium Lie in 1994. CSS1 became a W3C standard in December 1996.",
      use: "Layout, design tokens, theming, motion." },
    { year: 1996, name: "PostgreSQL", area: "backend", level: "working",
      origin: "Grew out of Berkeley's POSTGRES project from 1986.",
      use: "Schemas, migrations, queries that do not time out." },
    { year: 2004, name: "nginx", area: "devops", level: "solid",
      origin: "Igor Sysoev's answer to the C10k problem: 10,000 connections at once.",
      use: "Reverse proxy, TLS, caching, SPA hosting." },
    { year: 2005, name: "Git", area: "devops", level: "daily",
      origin: "Linus wrote it in about two weeks after the BitKeeper licence was pulled.",
      use: "Branching strategies, rebases, hooks." },
    { year: 2008, name: "Android", area: "mobile", level: "working",
      origin: "Google bought Android Inc. in 2005. The first phone, the HTC Dream, shipped in 2008.",
      use: "Built apps with Java back when Android was the place to be." },
    { year: 2009, name: "Node.js", area: "backend", level: "solid",
      origin: "Ryan Dahl introduced it at JSConf EU in 2009.",
      use: "APIs with NestJS, CLIs, build tooling." },
    { year: 2009, name: "Go", area: "backend", level: "learning",
      origin: "Robert Griesemer, Rob Pike and Ken Thompson at Google.",
      use: "Small, fast CLIs." },
    { year: 2010, name: "RxJS", area: "frontend", level: "daily",
      origin: "Reactive Extensions came out of Erik Meijer's team at Microsoft.",
      use: "Streams, operators, and knowing when not to use them." },
    { year: 2011, name: "Jenkins", area: "devops", level: "working",
      origin: "Forked from Hudson in 2011 after a naming dispute with Oracle.",
      use: "Build and release pipelines." },
    { year: 2012, name: "TypeScript", area: "frontend", level: "daily",
      origin: "Anders Hejlsberg, also behind Turbo Pascal and C#. Released October 2012.",
      use: "Strict mode, always." },
    { year: 2013, name: "Docker", area: "devops", level: "solid",
      origin: "Solomon Hykes showed it in a five-minute lightning talk at PyCon 2013.",
      use: "Every project ships in a container." },
    { year: 2013, name: "React", area: "frontend", level: "working",
      origin: "Jordan Walke at Facebook. Open-sourced at JSConf US in May 2013.",
      use: "Side projects, and a second opinion on how UIs should work." },
    { year: 2014, name: "Kubernetes", area: "devops", level: "learning",
      origin: "Built on lessons from Google's internal Borg system, open-sourced in 2014.",
      use: "Deployments, and Headlamp plugins." },
    { year: 2015, name: "Rust", area: "backend", level: "working",
      origin: "Graydon Hoare's side project from 2006. Version 1.0 shipped in May 2015.",
      use: "APIs and native desktop apps with GPUI." },
    { year: 2016, name: "Angular", area: "frontend", level: "daily",
      origin: "A ground-up rewrite of AngularJS, Miško Hevery's 2010 side project at Google.",
      use: "The day job: Signals, standalone components, NgRx." },
    { year: 2019, name: "GitHub Actions", area: "devops", level: "solid",
      origin: "CI/CD moved into the repository. Generally available in November 2019.",
      use: "Lint, test, build and release on every push." }
  ],

  // Projects. `repo` is the GitHub repo name under githubUser. Stars and
  // last-push dates are fetched live from GitHub when the page loads.
  // The first project with `featured: true` gets the big card.
  projects: [
    { repo: "fennoly", featured: true, kind: "self-hosted · full stack",
      desc: "A family drive: files and photos for the whole household, on our own hardware instead of someone else's cloud. A Rust API, a SvelteKit app you can install on any phone, and one Docker image to run it all.",
      stack: ["Rust", "SvelteKit", "PWA", "Docker"] },
    { repo: "kerf", kind: "desktop",
      desc: "A fast native Git branch diff viewer.",
      stack: ["Rust", "GPUI", "Git"] },
    { repo: "view-forge", kind: "angular · library",
      desc: "A schema-driven UI renderer for AI applications. Give it a JSON view contract and it renders real Angular components, wired with Signals.",
      stack: ["Angular", "Signals", "TypeScript"] },
    { repo: "pennoly", kind: "self-hosted",
      desc: "Family expense tracking that works offline and syncs when it can.",
      stack: ["Rust", "SvelteKit", "PWA"] },
    { repo: "reflog.day", kind: "pwa", live: "https://reflog.day",
      desc: "git log for your day. A local-first habit tracker.",
      stack: ["PWA", "Local-first"] },
    { repo: "headlamp-saved-views", kind: "devops · plugin",
      desc: "Save Kubernetes cluster, resource and filter state in Headlamp and reopen it in one click.",
      stack: ["TypeScript", "Kubernetes", "Headlamp"] },
    { repo: "loomless", kind: "cli",
      desc: "Turn a working session into a readable story, not a video.",
      stack: ["Go"] },
    { repo: "anivo", kind: "tool",
      desc: "Draw a diagram, split it into steps, get a smooth explainer video. Agent-ready through a CLI and MCP.",
      stack: ["TypeScript", "MCP"] },
    { repo: "lecturn", kind: "self-hosted",
      desc: "A self-hosted course library that organises downloaded courses like a learning platform, not a movie shelf.",
      stack: ["TypeScript", "Self-hosted"] }
  ],

  // What you are doing right now. kind: building | learning | digging
  nowUpdated: "November 2026",
  now: [
    { kind: "building", title: "Olvanthe",
      body: "A database client and SSH terminal in one native window. Rust and GPUI, no Electron." },
    { kind: "building", title: "The nnoly apps",
      body: "Fennoly, Pennoly and friends: small self-hosted apps for my family's files, money and day-to-day." },
    { kind: "learning", title: "Agents and integration patterns",
      body: "Where models can help real workflows without hiding the engineering underneath." },
    { kind: "digging", title: "Origin stories",
      body: "How the tools on this page came to be. It's the reason the timeline at the top exists." }
  ],

  // Off the clock. kind: playing | watching | listening
  off: [
    { kind: "playing", title: "Assassin's Creed Odyssey, done.",
      body: "Spider-Man is probably next." },
    { kind: "watching", title: "Mystery, horror, sci-fi.",
      body: "Anything with great storytelling and not too much drama. Inspirational films too." },
    { kind: "listening", title: "Good music, always.",
      body: "On while I code, on while I don't." }
  ],

  // Experience, newest first. `points` and `stack` are optional.
  experience: [
    { from: "2025", to: "Present", role: "Senior Software Engineer · UI", org: "Resilinc", place: "Full time",
      summary: "Promoted to senior on the UI team. Angular front ends for supply-chain risk software.",
      points: [],
      stack: ["Angular", "TypeScript", "RxJS"] },
    { from: "Apr 2023", to: "2025", role: "Software Engineer · UI", org: "Resilinc", place: "Full time",
      summary: "After about a year and a half working with Resilinc on contract, they asked me to join full time.",
      points: [],
      stack: ["Angular", "TypeScript", "RxJS"] },
    { from: "2021", to: "2023", role: "Senior Software Developer", org: "Infeon", place: "Formerly Pinnacle IT Solutions",
      summary: "Same company under a new name, in a senior role. This is where the Resilinc contract work began.",
      points: [],
      stack: ["Angular", "Node.js"] },
    { from: "Oct 2019", to: "2021", role: "Software Developer", org: "Pinnacle IT Solutions", place: "Startup",
      summary: "Joined as employee number 8. In three years the team grew to 30–35 people.",
      points: [],
      stack: ["Angular", "Node.js", "React"] }
  ],

  education: [
    { year: "2019", title: "Bachelor of Engineering, Information Technology" },
    { year: "2016", title: "Diploma in Information Technology" }
  ]
};
