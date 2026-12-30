/* global React, Cube */
// pages.jsx — all page bodies: landing variants, about, case studies, resume.

const { useState: useStateP } = React;

// ============================================================
// LANDING — the draggable 3D cube is the menu.
// ============================================================

function Landing({ onNavigate, idleSpin = true, momentum = 0.94, aboutEmphasis = "accent", drift = 26 }) {
  return (
    <div className="landing-a">
      <div className="landing-a__status">
        <span>Stockholm - 2026</span>
        <span>Drag the cube to explore →</span>
        <span>Open to roles</span>
      </div>
      <div className="cube-stage">
        <Cube onNavigate={onNavigate} idleSpin={idleSpin} momentum={momentum} aboutEmphasis={aboutEmphasis} drift={drift} />
        <div className="cube-stage__hint">
          <span className="dot"></span> Drag to rotate - release to glide
        </div>
      </div>
    </div>);

}

// ============================================================
// ABOUT
// ============================================================

function About({ onNavigate }) {
  return (
    <div className="about">
      <div className="about__portrait">
        <img src="assets/portrait.png" alt="Leo Stider on the rocks, with a lime sky." />
      </div>
      <div className="about__text">
        <h1>Hi, I'm Leo — a <em>UX-designer</em> based in Stockholm.</h1>
        <p>I've wanted to work with design all my life. I didn't realize it until I started my UX-design education at Chas Academy in 2023.</p>
        <p>I believe a great UX-designer is one who has a real understanding of their user, and the fundamentals and creativity to turn that understanding into a clear solution - FAST, thanks to AI-software.</p>
        <p>I also think a lot about people's time — including yours. That's why this site is short: a few clear points instead of a wall of text. If something here raises a question, ask — I'll happily go as deep as you want.</p>
        <p>I value empathy, openness, honesty and humor (obviously).</p>
        <div className="about__values">
          <span className="chip">Research</span>
          <span className="chip">Prototyping</span>
          <span className="chip">Service design</span>
          <span className="chip">Workshops</span>
          <span className="chip">Accessibility</span>
        </div>
      </div>
    </div>);

}

// ============================================================
// CASE STUDIES
// ============================================================

// Order of the cases everywhere: Work page, cube, and "Next case" links.
// To reorder, add or remove a case, change this list only.
const CASE_ORDER = ["jobbagenten", "slashtrain", "aiportfolio", "inamo"];

const CASES = {
  slashtrain: {
    year: "2026",
    kind: "Product",
    listTitle: "slashtra.in — an underground radio station anyone can run for the price of a server and a domain",
    cubeLabel: "Product — slashtra.in",
    eyebrow: "Product - 2026",
    title: "slashtra.in — an underground radio station anyone can run for the price of a server and a domain.",
    meta: [
    ["Role", "Designer + builder"],
    ["Tools", "Claude Code, SvelteKit, Discord"],
    ["Year", "Nov 2026"],
    ["Running cost", "Server + domain"],
    ["Live", { label: "slashtra.in", href: "https://slashtra.in" }]],

    cover: "ink",
    coverLive: {
      src: "https://slashtra.in",
      title: "slashtra.in, live",
      window: "slashtra.in - live",
      button: "Tune in to the radio here",
      note: "Nothing loads until you press. Here the music doesn't start by itself: after ACCEPT & TUNE IN, press the YouTube player.",
      caption: "The real station, not a recording. On slashtra.in itself the music starts as soon as you accept."
    },
    sections: [
    {
      h: "The problem",
      lead: "I wanted the feeling of old UK underground radio — one person's own selection, people calling in — without the cost of running a station.",
      body: [
      "I built slashtra.in because I like the radio format, and because it was fun. For me, music is less about listening and more about sharing. I prefer sets where a person has picked the tracks: it's more personal, more fun, and usually a better experience than whatever is played the most.",
      "In the old mixes from UK underground radio that I listen to, people call in and the host sends greetings. I miss that. Broadcasting on FM takes licences, but that was never the point. The question was: how can anyone run a station like that, as cheaply as possible?"]

    },
    {
      h: "How it works",
      body: [
      "The station never plays the music itself. Each listener's own YouTube player does, in sync with everyone else, so the music never passes through my server."],

      highlight: {
        title: "A clock, the music and the voices",
        items: [
        "The clock. A small server keeps one timeline: what's playing and since when. Every page follows it, so everyone hears the same track at the same second, and a late joiner lands mid-track, like tuning in.",
        "The music. Tracks are YouTube links, played in the official YouTube player on each listener's page, with a fade between tracks.",
        "The voices. Hosts and callers talk in Discord. A bot carries only their voices to the website, and the music dips while someone talks."]

      },
      image: { window: "slashtra.in - studio", src: "assets/slashtrain/running-order.png", alt: "The host desk's running order: DJ sets, an interview and call-ins, each with its length, and a button to start the programme", caption: "The host desk, where a programme is planned as a running order and DJs are booked. It's the part of the design I'm least happy with (see what I learned). Shown with the built-in example programme." },
      note: "Everything is modelled on a real radio station: programmes, hosts, DJs, a schedule and an ON AIR light. When I was unsure, I asked how a real station would do it."
    },
    {
      h: "Decisions that protect the selection",
      body: [
      "Most of my decisions were about one thing: keeping the music a person's own choice, not an algorithm's."],

      stories: [
      {
        t: "Autopilot is a waiting room",
        p: "I'd rather hear one person's set than a playlist everyone voted for — not everyone can like the same music. But opening the page to silence is worse than either. So when nobody is on, listeners suggest and vote for playlists, which a host approves first. It's the waiting room: as soon as a DJ's set starts, it takes over.",
        img: { window: "slashtra.in", src: "assets/slashtrain/autopilot.jpg", alt: "The listener page with the AUTOPILOT tab open: the house rotation playing and a list of playlists to vote for", caption: "Autopilot on the listener page: something always plays when nobody is on air, and listeners can vote for the next playlist." }
      },
      {
        t: "Call-ins through a switchboard people already know",
        p: "The first plan had three Discord channels: open mic, closed mic and a waiting room. I wanted the host to make sure people call in for the right reason, and I wanted someone who had never used the radio to take calls in a way they already know. So the line became four voice channels in a row — calling, waiting room, ready for stage, live mic — and the host drags callers from one to the next, as in any Discord server. The website follows along and shows listeners who is on air."
      },
      {
        t: "Three extra tracks, no more",
        p: "At first, a DJ couldn't add anything once the set had started. But a DJ may miss a song, or want to play a listener's request. So a DJ can now add three tracks during a set, and the host can grant one more at a time. The cap is there because I want a prepared, personal selection — not someone booking a slot and letting autoplay or a ready-made playlist run, and not anything that isn't music."
      }]

    },
    {
      h: "How it was built",
      body: [
      "I sketched the listener page first, in Skiss — a small drag-and-drop tool I made for simple sketches, when I just need to show something quickly. It lets me work faster: no opening Figma in the middle of a conversation with Claude, and Claude can draw back in the same sketch. Then I wrote the station down as a brief — hard rules, roles and a glossary of radio words — and built it with Claude Code in four days, in time for a release night on 4 November.",
      "It runs on a small rented server and a domain. The music streams from YouTube to each listener and the voices ran on LiveKit's free tier, so nothing else costs money. A bonus: Discord music bots tend to break after updates. Here, the music is just a browser tab, so I can book a friend and they can host the show themselves."],

      image: { window: "Skiss", src: "assets/slashtrain/first-sketch.png", alt: "A grey wireframe of the listener page: ON AIR light, logo, host and DJ tiles, a dock with the 200 × 200 YouTube player, faders and emoji, and the chat on the right", caption: "The sketch the build started from, made in Skiss." },
      tags: ["Real-time sync", "Radio", "Low cost"]
    },
    {
      h: "What I learned",
      body: [
      "The technology worked. What I learned is that a radio lives on its selection and on the people in it. I prefer listening to radio over running it, and a station only gets interesting to me when it plays music that I and the people around me like.",
      "That's why the part I'm most pleased with is how open it is: it costs almost nothing to run, and the hosts work in Discord, which they already know — so someone else could run the station with their own people.",
      "The call-ins worked because they borrowed a pattern people already know. The studio, where hosts plan programmes and play music, didn't — it asks them to learn something new, and it's the part I'm least happy with. If I did it again, I would model it on a widely used music program, so hosts have a familiar pattern to lean on."]

    }]

  },
  jobbagenten: {
    year: "2026",
    kind: "Product",
    listTitle: "Jobbagenten — it asks, I answer. It drafts, I approve",
    cubeLabel: "Product — Jobbagenten",
    eyebrow: "Product - 2026",
    title: "Jobbagenten — it asks, I answer. It drafts, I approve.",
    meta: [
    ["Role", "Designer + builder"],
    ["Tools", "Claude Code, Python"],
    ["Year", "Sep — Oct 2026"],
    ["Running cost", "0 kr extra"]],

    cover: "lav",
    coverArt: "squares",
    sections: [
    {
      h: "The problem",
      body: [
      "Nothing is as tedious as reading job ads. I already know what I want — I only read the ads to find out what they want. Most of that reading leads nowhere.",
      "So I designed Jobbagenten (Swedish for \"the job agent\") to do the reading for me, and to come to me only when it needs something only I can answer."]

    },
    {
      h: "How it works",
      body: [
      "Simple rules sort out the obvious no's. Then it checks each new ad against what it knows about me."],

      loop: true,
      afterLoop: [
      "One rule: it never makes things up. A truth guard reads every CV and letter before I see it."],
      image: { src: "assets/jobbagenten/truth-guard.png", alt: "The truth guard's verdict on a cover letter: rejected, with the reasons listed", caption: "The truth guard rejecting a draft. The letter claimed a design proposal and a portfolio link were attached — neither existed. Employer name blurred." },
      note: "A match goes both ways. The agent doesn't only look for jobs I qualify for, but for jobs I actually want: my wants and stances are part of the score, and an ad that goes against them scores lower — with the reason spelled out."
    },
    {
      h: "What I changed while using it",
      body: [
      "I built a first version of the whole flow in three days, then used it on my own job search for two weeks. Most of what I changed was about how the AI interprets information."],

      stories: [
      {
        t: "Match against the profile, not the CV",
        p: "At first, the agent matched ads against my CV. As the knowledge bank grew, it became a far better picture of me than the CV ever was. So now the agent always matches against the profile."
      },
      {
        t: "Fewer questions over time",
        p: "Early on, the agent asked a lot. Once the profile was rich enough, I no longer needed to answer much — and I had started getting matches I actually wanted, jobs I had read myself and some I applied for. So it now asks only when the answer decides a specific ad, and never the same thing twice."
      },
      {
        t: "Near misses come with a reason",
        p: "An ad that almost fits shouldn't just disappear. I wanted to judge for myself whether I'm missing it for something I could make up for. So near misses are shown with a short explanation of what's missing.",
        img: { src: "assets/jobbagenten/near-miss.png", alt: "A job card scored 45, just under the threshold of 50, with a paragraph on what is missing", caption: "A near miss: 45 points, just under my threshold of 50, with what's missing spelled out." }
      },
      {
        t: "A dial for how strict it is",
        p: "Using it showed that the right number of ads depends on how closely they must match. So I added a setting I can tune myself, to get a sensible selection worth applying to.",
        img: { src: "assets/jobbagenten/strictness.png", alt: "Settings card: autonomy level 1, match threshold 50 points, weekly cap 10 applications", caption: "How much the agent may do on its own: autonomy level, match threshold and a weekly cap." }
      },
      {
        t: "Private stays private",
        p: "While building it, I saw that when it drafted CVs, information travelled between AI chats further than I wanted — and depending on the job, I want to share different things. So anything in my competence profile can be marked private: it still counts when the agent matches me against ads, but it never appears in a CV or a cover letter. And anything on my keep-private list is scrubbed from everything sent to the AI."
      }]

    },
    {
      h: "What it learned about me",
      body: [
      "The knowledge bank is what makes the matches personal. Most of it came from my own answers, not from my CV."],

      figure: "knowledge"
    },
    {
      h: "What it found",
      body: [
      "The point was never to see more ads, but to read fewer and better ones."],

      figure: "funnel"
    },
    {
      h: "How it was built",
      body: [
      "I wrote the product down as a spec before any code — principles, onboarding, how much freedom the agent gets, and a build order — and built it with Claude Code.",
      "It costs nothing extra to run: Platsbanken's API is open, the data stays in a local database on my computer, and the AI runs on the Claude subscription I already have."],

      tags: ["AI agent", "Trust", "Personalisation"]
    },
    {
      h: "What's next",
      body: [
      "Today it works for one person. Before it can work for more, two things need solving: privacy, so that personal details are protected by meaning and not just by a word list, and cost, since many users would need a paid AI service instead of my own subscription.",
      "The next step is the writing. I want it to create CVs that both get through automated screening and include the right things — and that keep my own tone and thinking, so a CV or cover letter reads like a message from me, not from an AI."]

    },
    {
      h: "What I learned",
      body: [
      "It isn't a finished agent yet. The hard part so far has been tuning it until I was happy with the jobs it showed me — getting the AI to interpret information the way I meant it: what counts as a match, when to ask, and what to leave out. That is where most of my design work went."]

    }]

  },
  inamo: {
    year: "2025",
    kind: "Research",
    listTitle: "Mapping inamo's user-testing platform",
    cubeLabel: "Research — inamo",
    eyebrow: "Research - 2025",
    title: "inamo — mapping a remote user-testing platform.",
    meta: [
    ["Role", "UX Researcher"],
    ["Team", "Solo + 2 PMs"],
    ["Year", "Feb — May 2025"],
    ["Output", "Roadmap"]],

    cover: "lav",
    sections: [
    {
      h: "Summary",
      body: [
      "inamo (formerly Feedbackfrog) recently launched a platform that combines video conferencing, screening, recording, and transcription for remote user-testing. The platform was powerful, but the experience didn't fully meet the needs of its primary users — UX designers.",
      "I spoke directly with designers about their workflows, the friction they felt, and what they expected from the tool. Their insights revealed clear pain points and concrete opportunities.",
      "I turned those findings into a prioritized roadmap of design and feature updates — focused on changes that were both practical and cost-efficient — to help inamo strengthen usability and better serve its users."]

    },
    {
      h: "Background",
      body: [
      "I started with a competitor analysis — comparing key features across rival platforms and examining how each positioned itself through its branding."],

      highlight: {
        title: "Features observed across competitors",
        items: [
        "Transcription, playlists, and video export, with data analysis, heat-mapping, and card sorting.",
        "Reporting and dashboards with visualizations — one metric shown is average time per task.",
        "Tagged responses for organizing and analyzing insights post-test.",
        "Concept-testing and quick (48-hour) surveys to gather feedback on iteration proposals.",
        "Diary studies for tracking unboxing experiences or mapping customer journeys.",
        "Build-your-own panels of test participants.",
        "Smart filtering on playlists — search keywords across video clips to find every mention."]

      }
    },
    {
      h: "Strategy",
      body: [
      "I intentionally kept the research scope broad rather than narrowly defined. With no prior UX research available, there was limited qualitative insight into what users actually valued. At this stage, the goal was to explore widely, uncover real user needs, and identify areas worth investigating deeper."]

    },
    {
      h: "Method",
      body: [
      "I conducted semi-structured interviews with UX designers — a method that gives both broad understanding of motivations and pain points while leaving room for deeper exploration when participants react emotionally to a topic.",
      "Across five interviews I gathered 58 findings. I analyzed and organized them into 15 recurring themes, tagging each finding with an ID for traceability.",
      "During discovery I used AI for transcribing interviews, generating interview-guide ideas, and managing large volumes of text."],

      quote: {
        text: "But it also requires clear instructions, and you can't ask follow-up questions. It's a tradeoff. For certain types of tests — first impressions, navigation — unmoderated works very well. But when you want to understand why someone thinks a certain way, moderated is better.",
        attr: "A2F4"
      }
    },
    {
      h: "Result",
      body: [
      "When categorizing insights I focused on the patterns the data revealed, rather than forcing them back through my original research questions. This kept the study open, and the resulting insights stayed close to what users actually felt. Each insight included a hypothesis suggesting how inamo could improve the product to match that need."],

      tags: ["Pain point", "Unmoderated", "In-/experience"]
    },
    {
      h: "Roadmap",
      body: [
      "These insights — paired with an understanding of the company's vision and financial capacity — were translated into a roadmap outlining how to prioritize further development of the product in a way that maximizes usability while balancing cost-efficiency and revenue potential.",
      "The final roadmap presented to the company included ten recommendations — eight of which were directly tied to the digital product. These highlighted which development initiatives should be prioritized moving forward.",
      "Thanks for reading.  — Leo"]

    }]

  },
  aiportfolio: {
    year: "2026",
    kind: "Product",
    listTitle: "AI portfolio redesign — rebuilt with Claude",
    cubeLabel: "Product — AI portfolio redesign",
    eyebrow: "Product - 2026",
    title: "AI portfolio redesign — rebuilding this site with Claude.",
    meta: [
    ["Role", "Designer + builder"],
    ["Tools", "Claude Code, Claude"],
    ["Year", "2026"],
    ["Output", "This site"]],

    cover: "ink",
    sections: [
    {
      h: "Summary",
      body: [
      "My previous portfolio lived in Framer. It worked, but I wanted to practice building with AI tools — so I rebuilt it from scratch.",
      "I used Claude to develop the design system and Claude Code to handle the front-end. The result is a tighter, more polished version of my old portfolio: same visual instincts, sharper execution, full ownership of the code."]

    },
    {
      h: "Why I rebuilt it",
      body: [
      "To keep my skills relevant. AI-assisted design and development is where the market is heading, and I'd rather learn by doing than watch from the side. Rebuilding something I already knew well meant I could focus entirely on the workflow, not the problem."]

    },
    {
      h: "Process",
      body: [
      "I treated Claude the way I'd treat a developer: describing intent, reviewing output, iterating fast. The design system came first — one accent, one typeface, straight lines — then I built against it.",
      "The process was largely frictionless. The few obstacles I hit were resolved quickly with Claude's help. That speed compounded: faster iteration meant more attempts, more attempts meant a better result. Claude Code handled React, hash routing, and cube physics. I stayed focused on hierarchy, motion, copy, and restraint."],

      tags: ["Claude Code", "Design system", "Prototype"]
    },
    {
      h: "The cube",
      body: [
      "Not strictly necessary — but a portfolio is often a recruiter's first interaction with how you think about interaction. A tactile, memorable navigation element is a deliberate choice: I care about feel, not just function, and I'm willing to commit to that even when the safe option exists."]

    },
    {
      h: "Result",
      body: [
      "A portfolio I actually own, and a clearer picture of what AI can do in a design workflow. Honestly — it can handle a lot. But that's not a threat to the role, it's an opportunity: when AI absorbs the execution, designers get more time for the thing that actually drives better products — talking to users."]

    }]

  }
};

// Counts from Leo's own Jobbagenten database (22 Sep – 8 Oct 2026).
// Only counts — no personal details.
const KNOWLEDGE_MODEL = {
  cv: 16, // 4 jobs + 3 educations + 9 skills in the uploaded CV
  bank: 199, // items in the latest competence profile (version 6)
  // Where the 110 roles, skills, projects and education came from (each has a source)
  sources: [
  { label: "from my own answers", n: 72, tone: "accent" },
  { label: "cite my CV", n: 20, tone: "ink" },
  { label: "from earlier texts — project write-ups, letters, conversations", n: 18, tone: "line" }],

  // What's in it, in four groups (94 + 42 + 23 + 40 = 199)
  parts: [
  { label: "skills", n: 94, tone: "ink" },
  { label: "ways of working", n: 42, tone: "mid" },
  { label: "wants and stances", n: 23, tone: "accent" },
  { label: "roles, projects, education and more", n: 40, tone: "line" }],

  verified: [107, 110],
  questions: [39, 47]
};

function KnowledgeModel() {
  const m = KNOWLEDGE_MODEL;
  const Stack = ({ items, label }) =>
  <div className="kmodel__stack" role="img" aria-label={label}>
      {items.map((p) =>
    <div key={p.label} className={`kmodel__seg kmodel__seg--${p.tone}`} style={{ flexGrow: p.n }} data-tip={`${p.n} ${p.label}`} />
    )}
    </div>;

  const Key = ({ items }) =>
  <div className="kmodel__key-row">
      {items.map((p) =>
    <div key={p.label} className="kmodel__key-item">
          <i className={`kmodel__chip kmodel__seg--${p.tone}`} />
          <span><b>{p.n}</b> {p.label}</span>
        </div>
    )}
    </div>;

  return (
    <figure className="kmodel" aria-label="How much Jobbagenten knows about me">
      <div className="kmodel__compare">
        <p className="kmodel__headline">Jobbagenten knows <b>over 12 times more</b> about me than my CV.</p>
        <div className="kmodel__nest">
          {(() => {
            // Equal-area encoding: side grows with the square root of the count.
            const big = 160, small = Math.round(big * Math.sqrt(m.cv / m.bank));
            return (
              <svg viewBox={`0 0 ${big + 2} ${big + 2}`} width={big + 2} height={big + 2} role="img"
              aria-label={`${m.cv} facts before Jobbagenten, ${m.bank} facts with Jobbagenten`}>
                <rect x="1" y="1" width={big} height={big} fill="var(--accent)" stroke="var(--ink)" strokeWidth="1" />
                <rect x="1" y={big + 1 - small} width={small} height={small} fill="var(--ink)" />
              </svg>);

          })()}
          <div className="kmodel__nest-key">
            <div className="kmodel__key-item"><i className="kmodel__chip kmodel__seg--accent" /><span><b>{m.bank}</b> facts with Jobbagenten</span></div>
            <div className="kmodel__key-item"><i className="kmodel__chip kmodel__seg--ink" /><span><b>{m.cv}</b> facts before Jobbagenten — my CV</span></div>
            <div className="kmodel__nest-note">Area = number of facts.</div>
          </div>
        </div>
      </div>

      <div className="kmodel__block">
        <h5 className="kmodel__h">Where they came from <span className="kmodel__h-note">- roles, skills, projects and education (110)</span></h5>
        <Stack items={m.sources} label="Of 110 roles, skills, projects and education: 72 from my own answers, 20 cite my CV, 18 from earlier texts" />
        <Key items={m.sources} />
      </div>

      <div className="kmodel__block">
        <h5 className="kmodel__h">What's in it</h5>
        <Stack items={m.parts} label="94 skills, 42 ways of working, 23 wants and stances, 40 roles, projects, education and more" />
        <Key items={m.parts} />
      </div>

      <figcaption className="kmodel__cap">Counts from my own Jobbagenten database, 22 September – 8 October 2026.</figcaption>
    </figure>);

}

// How it sorts new ads: check the fit against what it knows about me; a gap
// becomes a question, and my answer goes back into what it knows.
//
// Real text in a CSS grid, so it reflows: wide screens show the sideways flow,
// narrow screens (styles.css, max-width 720px) a tall one. The lines are drawn
// cell by cell: each connector is a grid cell holding line pieces placed in %
// of that cell, so a line through a column always lands on the same x.
// Piece: ["h", y, x1, x2, dashed] | ["v", x, y1, y2, dashed] | ["a", dir, x, y]
const KLOOP_LINES = {
  // wide: cols 1 ads · 2 gap · 3 check · 4 rail · 5 ways · 6 gap · 7 question
  //       rows 1 knows · 3 fits · 5 can't judge · 7 doesn't fit (even = gaps)
  wide: [
  [1, 3, [["h", 50, 50, 100], ["v", 50, 50, 100]]], // knows → down to check
  [1, 4, [["h", 50, 0, 100]]],
  ["2 / 5", 3, [["v", 50, 0, 100], ["a", "down", 50, 100]]],
  [3, 4, [["v", 50, 50, 100], ["h", 50, 50, 100], ["a", "right", 100, 50]]], // the rail
  [4, 4, [["v", 50, 0, 100]]],
  [5, 4, [["v", 50, 0, 100], ["h", 50, 0, 100], ["a", "right", 100, 50]]],
  [6, 4, [["v", 50, 0, 100]]],
  [7, 4, [["v", 50, 0, 50], ["h", 50, 50, 100], ["a", "right", 100, 50]]],
  [1, 6, [["h", 50, 0, 100], ["a", "left", 0, 50]]], // answer back into knows
  [3, 6, [["h", 50, 0, 100, true]]], // fits → question, dashed
  [5, 6, [["h", 50, 0, 100], ["a", "right", 100, 50]]],
  [1, 7, [["h", 50, 0, 85], ["v", 85, 50, 100]]],
  [2, 7, [["v", 85, 0, 100]]],
  [3, 7, [["v", 85, 0, 100], ["h", 50, 0, 25, true], ["v", 25, 50, 100, true]]],
  [4, 7, [["v", 85, 0, 100], ["v", 25, 0, 100, true], ["a", "down", 25, 100]]]],
  // narrow: cols 1 rail · 2 stub · 3 boxes · 4 dashed lane · 5 way back
  //         rows 1 knows · 3 check · 5 fits · 7 can't judge · 9 question · 11 doesn't fit
  narrow: [
  [1, 4, [["h", 50, 0, 100], ["a", "left", 0, 50]]],
  [1, 5, [["h", 50, 0, 50], ["v", 50, 50, 100]]],
  [2, 1, [["v", 50, 0, 100], ["a", "down", 50, 100]]],
  ["2 / 9", 5, [["v", 50, 0, 100]]],
  ["4 / 11", 1, [["v", 50, 0, 100]]],
  [5, 1, [["h", 50, 50, 100]]], // stubs start on the rail, not beside it
  [7, 1, [["h", 50, 50, 100]]],
  [5, 2, [["h", 50, 0, 100], ["a", "right", 100, 50]]],
  [5, 4, [["h", 50, 0, 50, true], ["v", 50, 50, 100, true]]],
  ["6 / 9", 4, [["v", 50, 0, 100, true]]],
  [7, 2, [["h", 50, 0, 100], ["a", "right", 100, 50]]],
  [8, 3, [["v", "24px", 0, 100], ["a", "down", "24px", 100]]],
  [9, 4, [["v", 50, 0, 30, true], ["h", 30, 0, 50, true], ["a", "left", 0, 30], ["h", 70, 0, 100]]],
  [9, 5, [["v", 50, 0, 70], ["h", 70, 0, 50]]],
  [11, 1, [["v", 50, 0, 50], ["h", 50, 50, 100]]],
  [11, 2, [["h", 50, 0, 100], ["a", "right", 100, 50]]]]
};

function KloopLines({ which }) {
  const at = (v) => typeof v === "number" ? `${v}%` : v;
  const upTo = (v) => `calc(100% - ${at(v)})`;
  return KLOOP_LINES[which].map(([row, col, pieces], i) =>
  <div key={i} className={`kloop__c kloop__c--${which}`} style={{ gridRow: row, gridColumn: col }}>
      {pieces.map(([k, a, b, c, dash], j) =>
    k === "h" ? <i key={j} className={`kloop__h${dash ? " kloop__dash" : ""}`} style={{ top: at(a), left: at(b), right: upTo(c) }} /> :
    k === "v" ? <i key={j} className={`kloop__v${dash ? " kloop__dash" : ""}`} style={{ left: at(a), top: at(b), bottom: upTo(c) }} /> :
    <i key={j} className={`kloop__head kloop__head--${a}`} style={{ left: at(b), top: at(c) }} />
    )}
    </div>
  );
}

function LoopModel() {
  const box = (cls, title, text) =>
  <div className={`kloop__box kloop__box--${cls}`}>
      <span className="kloop__title">{title}</span>
      {text && <span className="kloop__small">{text}</span>}
    </div>;
  return (
    <figure className="kmodel kloop" aria-label="How Jobbagenten sorts new ads">
      <p className="kloop__sr">New ads are checked for fit against what it knows about me. A fit becomes a tailored CV and letter for me to approve. If it can't judge an ad yet, it has found a gap in what it knows about me, and it asks me about the gap; a good fit with a gap is asked about first too. My answer fills the gap and goes back into what it knows about me. Ads that don't fit are set aside, and I can still see why.</p>
      <div className="kloop__grid" aria-hidden="true">
        {box("knows", "What it knows about me", "CV, letters, projects, wants, answers")}
        <div className="kloop__in">
          <div className="kloop__box kloop__box--check"><span className="kloop__title">Check the fit</span></div>
          <div className="kloop__adsarrow" />
          <div className="kloop__box kloop__box--ads"><span className="kloop__small">New ads</span></div>
        </div>
        {box("fits", "Fits", "Tailored CV + letter, for me to approve")}
        {box("cant", "Can't judge it yet", "It finds a gap in what it knows about me")}
        {box("dsnt", "Doesn't fit", "Set aside, I can still see why")}
        <div className="kloop__box kloop__box--ask">
          <span className="kloop__title">It asks me about the gap</span>
          <span className="kloop__small">My answer fills it</span>
        </div>
        <span className="kloop__note">a gap? it asks first</span>
        <KloopLines which="wide" />
        <KloopLines which="narrow" />
      </div>
    </figure>);

}

// Ads in my own search (22 Sep – 8 Oct 2026): collected, assessed by the AI, shown to me.
const FUNNEL_MODEL = { collected: 782, assessed: 196, shown: 25, matches: 7, near: 18 };

function FunnelModel() {
  const f = FUNNEL_MODEL;
  const big = 200;
  const side = (n) => Math.round(big * Math.sqrt(n / f.collected)); // equal-area encoding
  const a = side(f.assessed), s = side(f.shown);
  return (
    <figure className="kmodel" aria-label="Out of 782 ads, it showed me 25">
      <div className="kmodel__compare kmodel__compare--last">
        <p className="kmodel__headline">Out of <b>782</b> ads, it showed me <b>25</b>.</p>
        <div className="kmodel__nest">
          <svg viewBox={`0 0 ${big + 2} ${big + 2}`} width={big + 2} height={big + 2} role="img"
          aria-label={`${f.collected} ads collected, ${f.assessed} assessed by the AI, ${f.shown} shown to me`}>
            <rect x="1" y="1" width={big} height={big} fill="var(--paper)" stroke="var(--ink)" strokeWidth="1" />
            <rect x="1" y={big + 1 - a} width={a} height={a} fill="var(--fg-muted)" />
            <rect x="1" y={big + 1 - s} width={s} height={s} fill="var(--accent)" stroke="var(--ink)" strokeWidth="1" />
          </svg>
          <div className="kmodel__nest-key">
            <div className="kmodel__key-item"><i className="kmodel__chip kmodel__seg--line" /><span><b>{f.collected}</b> ads collected</span></div>
            <div className="kmodel__key-item"><i className="kmodel__chip kmodel__seg--mid" /><span><b>{f.assessed}</b> assessed by the AI, most promising first</span></div>
            <div className="kmodel__key-item"><i className="kmodel__chip kmodel__seg--accent" /><span><b>{f.shown}</b> worth reading — {f.matches} matches, {f.near} near matches</span></div>
            <div className="kmodel__nest-note">Area = number of ads.</div>
          </div>
        </div>
      </div>
      <figcaption className="kmodel__cap">From my own Jobbagenten database, 22 September – 8 October 2026.</figcaption>
    </figure>);

}

// The project's symbol: what my CV held (dark) inside what Jobbagenten knows (lime).
// Equal-area encoding, same numbers as the knowledge model.
function SquaresCover() {
  const m = KNOWLEDGE_MODEL;
  const big = 240, small = Math.round(big * Math.sqrt(m.cv / m.bank));
  return (
    <svg className="case__cover-art" viewBox={`0 0 ${big + 2} ${big + 2}`} role="img"
    aria-label="A small dark square inside a large green square: my CV inside what Jobbagenten knows about me">
      <rect x="1" y="1" width={big} height={big} fill="var(--accent)" stroke="var(--ink)" strokeWidth="1" />
      <rect x="1" y={big + 1 - small} width={small} height={small} fill="var(--ink)" />
    </svg>);

}

// A product screenshot, framed so it reads as an image of the UI:
// a dark stage, a simple window bar, then the screen.
// The window title bar drawn above screenshots and the live embed.
function ShotBar({ label }) {
  return (
    <div className="case__shot-bar" aria-hidden="true">
      <span>{label}</span>
      <svg className="case__shot-ctl" viewBox="0 0 138 28" width="138" height="28">
        <path d="M18 14.5h10" />
        <rect x="64.5" y="9.5" width="9" height="9" />
        <path d="M110 10l9 9M119 10l-9 9" />
      </svg>
    </div>);

}

// A live site inside the case, loaded only when the reader presses the button, so nothing from
// the site (or anything it embeds) loads before then.
function LiveFrame({ live }) {
  const [on, setOn] = useStateP(false);
  return (
    <figure className="case__shot case__live">
      <div className="case__shot-stage">
        <div className="case__shot-window">
          <ShotBar label={live.window} />
          {on ?
          <iframe className="case__live-frame" src={live.src} title={live.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture" /> :

          <div className="case__live-poster">
              {live.poster && <img src={live.poster} alt="" />}
              <button type="button" className="pds-btn pds-btn--accent" onClick={() => setOn(true)}>{live.button}</button>
              <p>{live.note}</p>
            </div>
          }
        </div>
      </div>
      <figcaption>
        {live.caption}{" "}
        <a href={live.src} target="_blank" rel="noopener">Open it in a new tab</a>
      </figcaption>
    </figure>);

}

function Shot({ img, story }) {
  return (
    <figure className={`case__shot${story ? " case__shot--story" : ""}`}>
      <div className="case__shot-stage">
        <div className="case__shot-window">
          <ShotBar label={img.window || "Jobbagenten"} />
          <img src={img.src} alt={img.alt} loading="lazy" />
        </div>
      </div>
      {img.caption && <figcaption>{img.caption}</figcaption>}
    </figure>);

}

// The case after `id` in CASE_ORDER, wrapping round to the first.
const nextCaseId = (id) => CASE_ORDER[(CASE_ORDER.indexOf(id) + 1) % CASE_ORDER.length];

function CaseStudy({ id, onNavigate }) {
  const caseId = CASES[id] ? id : CASE_ORDER[0];
  const c = CASES[caseId];
  const next = nextCaseId(caseId);
  return (
    <article className="case">
      <div className="case__eyebrow">{c.eyebrow}</div>
      <h1 className="case__title">{c.title}</h1>
      <div className="case__meta">
        {c.meta.map(([k, v], i) =>
        <div key={i}>
            <span className="case__meta-key">{k}</span>
            <span className="case__meta-val">
              {v && v.href ?
            <a href={v.href} target="_blank" rel="noopener">{v.label}</a> :
            v}
            </span>
          </div>
        )}
      </div>

      {c.coverLive ? <LiveFrame live={c.coverLive} /> :
      <div className={`case__cover case__cover--${c.cover}`}>
        {c.coverArt === "squares" ? <SquaresCover /> :
        c.coverImg ?
        <img src={c.coverImg} alt={c.coverAlt || ""} /> :
        <>Cover placeholder - {c.eyebrow}</>}
      </div>}

      {c.sections.map((s, i) =>
      <section className={`case__section${s.lead ? " case__section--lead pds-panel" : ""}`} key={i}>
          <h2>{s.h}</h2>
          {s.lead && <h3 className="case__lead">{s.lead}</h3>}
          {s.body.map((p, j) => <p key={j}>{p}</p>)}
          {s.loop && <LoopModel />}
          {s.afterLoop && s.afterLoop.map((p, j) => <p key={`after-${j}`} className="case__after-model">{p}</p>)}
          {s.highlight &&
        <div className="case__highlight" style={{ marginTop: 24 }}>
              <h4>{s.highlight.title}</h4>
              <ul>{s.highlight.items.map((it, k) => <li key={k}>{it}</li>)}</ul>
            </div>
        }
          {s.image && <Shot img={s.image} />}
          {s.live && <LiveFrame live={s.live} />}
          {s.stories &&
        <div className="case__stories">
              {s.stories.map((st, k) =>
          <div className="case__story" key={k}>
                  <div className="case__story-text">
                    <h4>{st.t}</h4>
                    <p>{st.p}</p>
                  </div>
                  {st.img && <Shot img={st.img} story />}
                </div>
          )}
            </div>
        }
          {s.note && <p className="case__note">{s.note}</p>}
          {s.figure === "knowledge" && <KnowledgeModel />}
          {s.figure === "funnel" && <FunnelModel />}
          {s.quote &&
        <blockquote className="case__quote">
              "{s.quote.text}"
              <span className="case__quote-attr">— {s.quote.attr}</span>
            </blockquote>
        }
          {s.tags &&
        <div className="case__tags">
              {s.tags.map((t, k) =>
          <span key={k} className={`case__tag ${k === 0 ? 'case__tag--ink' : k === 2 ? 'case__tag--accent' : ''}`}>{t}</span>
          )}
            </div>
        }
        </section>
      )}

      <a className="case__next" onClick={() => onNavigate("case", next)}>
        <div>
          <span className="case__next-key">Next case</span>
          <span className="case__next-title">{CASES[next].title.split(" — ")[0]}</span>
        </div>
        <span style={{ fontSize: 28 }}>→</span>
      </a>
    </article>);

}

// ============================================================
// WORK INDEX
// ============================================================

function WorkIndex({ onNavigate }) {
  const cases = CASE_ORDER.map((id) => ({ id, year: CASES[id].year, kind: CASES[id].kind, title: CASES[id].listTitle }));

  return (
    <div style={{ maxWidth: 1080, margin: "0 auto", padding: "clamp(40px, 6vw, 96px) var(--gutter)" }}>
      <h1 style={{ fontSize: "clamp(48px, 7vw, 96px)", fontWeight: 300, letterSpacing: "-0.04em", lineHeight: 0.95, marginBottom: 48 }}>
        Things I designed, researched, and shipped.
      </h1>
      <div className="pds-rows">
        {cases.map((c) =>
        <a key={c.id} className="pds-row" onClick={() => onNavigate("case", c.id)} style={{ cursor: 'pointer' }}>
            <div className="pds-row__body">
              <div className="pds-row__meta">
                <span>{c.year}</span>
                <span className="pds-row__meta-sep">-</span>
                <span>{c.kind}</span>
              </div>
              <div className="pds-row__title">{c.title}</div>
            </div>
            <button className="pds-row__cue">View case →</button>
          </a>
        )}
      </div>
    </div>);

}

// ============================================================
// RESUME — content matches the user's PDF resume
// ============================================================

function Resume() {
  return (
    <div className="resume__stage">
<article className="resume">
        <div className="resume__head">
          <h1 className="resume__name">LEO STIDER</h1>
          <div className="resume__contact">
            <a href="mailto:leostider@gmail.com" target="_blank" rel="noopener noreferrer">leostider@gmail.com</a>{" | "}<a href="tel:+46720116696" target="_blank" rel="noopener noreferrer">(+46) 720 11 66 96</a>{" | "}<a href="https://www.linkedin.com/in/leo-stider-0b781028b/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="resume__read">[READ: 45 SEC]</div>

        <h2>Experience</h2>

        <div className="resume__entry">
          <h3>Frenda — Customer support</h3>
          <span className="when">October 2026 – Present</span>
          <p>Customer support for a digital cloud platform for dental practices.</p>
        </div>

        <div className="resume__entry">
          <h3>AI-assisted Design &amp; Prototyping</h3>
          <span className="when">April 2026 – Present</span>
          <p>Extensive experience using Claude Design and Claude Code to rapidly explore concepts and produce high-fidelity prototypes.</p>
        </div>

        <div className="resume__entry">
          <h3>Evaluation of UI and user research</h3>
          <span className="when">March 2026</span>
          <p>Evaluated UI for usability and accessibility improvements, as well as the planned user research, including interviews.</p>
        </div>

        <div className="resume__entry">
          <h3>inamo (Feedbackfrog) — Market and user-research</h3>
          <span className="when">February 2025 – May 2025</span>
          <p>Mapped products and markets to create prioritized roadmaps based on ROI, usability, and user insights, providing direction for continued product development.</p>
        </div>

        <div className="resume__entry">
          <h3>Arcledi OÜ — Developing product</h3>
          <span className="when">October 2024 – February 2025</span>
          <p>Led concept design projects for two SaaS products.</p>
        </div>

        <h2>Education</h2>

        <div className="resume__entry">
          <h3>Chas Academy — UX-design and agile project management</h3>
          <span className="when">August 2023 – June 2025</span>
          <ul>
            <li>User research</li>
            <li>Agile project management</li>
            <li>UI-design and prototyping</li>
            <li>Testing and validation</li>
            <li>Web development</li>
            <li>Business benefit (service design)</li>
            <li>Digital accessibility</li>
          </ul>
        </div>

        <div className="resume__entry">
          <h3>Stockholm University</h3>
          <ul>
            <li>Psychology I</li>
            <li>Practical philosophy I</li>
          </ul>
        </div>

        <div className="resume__foot">
          <a href="mailto:leostider@gmail.com" target="_blank" rel="noopener noreferrer" style={{border:0}}>leostider@gmail.com</a>
          <span>|</span>
          <a href="tel:+46720116696" target="_blank" rel="noopener noreferrer" style={{border:0}}>(+46) 720 11 66 96</a>
          <span>|</span>
          <a href="https://www.linkedin.com/in/leo-stider-0b781028b/" target="_blank" rel="noopener noreferrer" style={{border:0}}>LinkedIn</a>
        </div>
      </article>
    </div>);

}

Object.assign(window, { Landing, About, CaseStudy, WorkIndex, Resume, CASES, CASE_ORDER });