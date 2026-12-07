import Reveal from "./Reveal.jsx";

const CHALLENGES = [
  {
    title: "Offline-first sync",
    body: "Technicians work on factory floors with no signal. Built the mobile app to read and write locally first, then reconcile with the server once a connection comes back.",
  },
  {
    title: "Strict tenant isolation",
    body: "Every query across the app is scoped by organization at the database layer, so one factory's data can never leak into another's, even with shared infrastructure.",
  },
  {
    title: "Timezone bugs in downtime hours",
    body: "Postgres date columns, UTC timestamps, and a Riyadh offset were disagreeing with each other, producing wrong downtime totals. Traced it to where each layer silently assumed a different timezone and normalized it at one boundary.",
  },
  {
    title: "A PDF that tripled its own length",
    body: "A 110-page export became 330 pages. PDFKit's auto-pagination was re-running the footer loop on every overflow it created, compounding itself. Fixed by rendering the footer once per page after layout, not inside the content loop.",
  },
  {
    title: "Mobile login redirect loop",
    body: "Some mobile browsers were blocking the cross-origin cookie the login flow relied on, bouncing users back to the login screen. Added Bearer-token auth alongside the cookie so login doesn't depend on third-party cookie support.",
  },
  {
    title: "Photo storage migration",
    body: "Moved repair photo storage from Cloudinary to Supabase Storage after a dependency vulnerability audit flagged a transitive package, without losing any existing photo references.",
  },
];

const MORE = [
  {
    title: "Proposal Pipeline v2 — LLM Job-Triage & Proposal App",
    tag: "LLM · evaluated",
    summary:
      "A Streamlit app that takes a pasted job post or link and returns one of three decisions: Apply, Apply with questions, or Skip with a single stated reason, so time goes only to jobs worth pursuing.",
    points: [
      "Generates a tailored proposal for every job marked Apply, under a hard rule that it may only claim real past work. A dedicated claim checker verifies every claim against a record of completed projects before anything is shown.",
      "One Pydantic schema per LLM step for typed, validated output, with a Gemini → Groq fallback chain when the primary model is unavailable.",
      "Evaluated with 12 frozen test cases, an LLM-as-judge rubric and 100 pytest tests. Decisions matched expected outcomes on every recorded run, across 30+ live runs.",
    ],
    stack: ["Python", "Streamlit", "Pydantic", "Gemini", "Groq", "pytest"],
    href: "https://github.com/mustafasaleem22/Proposals_Quest",
    cta: "View code →",
  },
  {
    title: "Inbox Helper — Recruiter Inbox Triage",
    tag: "LLM · human-in-the-loop",
    summary:
      "A Streamlit app that sorts candidate messages into 8 intent categories, drafts a short reply for each, and lets the recruiter approve, request changes on, or hold every draft. Nothing is sent automatically.",
    points: [
      "Blocks prompt-injection attempts with a pre-check before text reaches the model, and treats message content strictly as data.",
      "Flags risky drafts (salary figures, date commitments, other candidates' names) and runs a second-model judge against the rules.",
      "Pydantic-validated output behind a Gemini → Groq fallback chain; near-duplicate messages from one sender are merged.",
      "Optional read-only Gmail and Calendar integration to suggest interview slots, a mock mode for demos, and pytest on every push via GitHub Actions.",
    ],
    stack: ["Python", "Streamlit", "Pydantic", "Gemini", "Groq", "pytest", "GitHub Actions"],
    href: "https://github.com/mustafasaleem22/Inbox-helper",
    cta: "View code →",
  },
  {
    title: "Propel — AI Proposal Pipeline (iOS)",
    tag: "Team project · on the App Store",
    summary:
      "iOS app for an AI proposal pipeline, built in React Native as part of a team. Sign-in with email, Google and Apple, a searchable Upwork job board, proposal review and revision flows, and a status dashboard.",
    points: [
      "Cut proposal turnaround from over an hour to roughly 10–15 minutes by generating the use case, proposal and image script in about a minute.",
      "Integrated with the team's n8n pipeline and Firebase backend through webhook contracts; work tracked in Azure DevOps.",
    ],
    stack: ["React Native", "JavaScript", "Firebase", "n8n", "Azure DevOps"],
    href: "https://apps.apple.com/us/app/propelapp/id6789277013",
    cta: "View on the App Store →",
  },
  {
    title: "Diu AI — Trend-to-Content Publishing (iOS)",
    tag: "Team project · on the App Store",
    summary:
      "iOS app that turns trending keywords in a user's niche into daily post drafts and weekly blogs, built in React Native as part of a team.",
    points: [
      "Niche-based onboarding that personalises keywords, drafts and blogs, with a home feed of today's keywords and latest content.",
      "One-tap LinkedIn publishing: the app opens LinkedIn with the post prefilled. Weekly blogs render with embedded images.",
      "Integrated with the team's n8n content workflows through webhook contracts; work tracked in Azure DevOps.",
    ],
    stack: ["React Native", "JavaScript", "n8n", "Azure DevOps"],
    href: "https://apps.apple.com/us/app/diu-ai/id6780266208",
    cta: "View on the App Store →",
  },
  {
    title: "Diviso — Group-Trip Bill Splitter",
    tag: "Mobile · Android",
    summary:
      "A Flutter mobile app for splitting shared costs on group trips. Expenses are split only among the members who took part, with automatic rebalancing and settlement tracking.",
    points: [],
    stack: ["Flutter", "Dart", "Android"],
  },
];

const WEB_SHOTS = [
  { src: "/screens/web-dashboard.jpg", label: "Web — plant dashboard, breakdown hours & cost" },
  { src: "/screens/web-machine-history.jpg", label: "Web — machine history report" },
  { src: "/screens/web-breakdowns.jpg", label: "Web — breakdown (BMR) requests" },
];

const MOBILE_SHOTS = [
  { src: "/screens/mob-operator-dashboard.jpg", label: "Mobile — operator dashboard" },
  { src: "/screens/mob-operator-dashboard-ar.jpg", label: "Mobile — same screen, full Arabic RTL" },
  { src: "/screens/mob-apm-schedule.jpg", label: "Mobile — checklists & APM schedule" },
  { src: "/screens/mob-technician-home.jpg", label: "Mobile — technician: assigned repairs" },
  { src: "/screens/mob-repair-form.jpg", label: "Mobile — technician repair form" },
  { src: "/screens/mob-operator-report.jpg", label: "Mobile — operator breakdown report" },
];

function Shot({ src, label, tall }) {
  return (
    <figure className="m-0">
      <img
        src={src}
        alt={label}
        loading="lazy"
        className={`w-full rounded-xl border border-line object-cover object-top ${
          tall ? "aspect-[9/19]" : "aspect-[16/10]"
        }`}
      />
      <figcaption className="mt-2 text-xs text-mist">{label}</figcaption>
    </figure>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section-pad">
      <Reveal>
        <span className="eyebrow mb-6">// featured work</span>
        <h2 className="font-display text-3xl font-semibold md:text-4xl">Projects</h2>
      </Reveal>

      {/* MGCOps — featured case study */}
      <Reveal delay={0.1} className="glow-card mt-10 p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="chip border-white/40 text-white">// 01 · featured</span>
          <span className="chip">Live · commissioned build</span>
        </div>

        <h3 className="mt-6 font-display text-2xl font-semibold md:text-3xl">
          Asset Maintenance ERP — Multi-Tenant Industrial Platform
        </h3>
        <p className="mt-3 max-w-3xl text-mist">
          Sole engineer on a multi-tenant maintenance ERP for a Saudi
          industrial operation — commissioned, built end to end, and in
          production: database schema, REST API, React web client, and a
          code-signed React Native Android release.
        </p>

        <ul className="mt-6 space-y-3 max-w-3xl">
          {[
            "Offline-first sync on WatermelonDB, so technicians can log repairs with no connectivity, with conflict resolution on reconnect — the constraint that drove most of the architecture.",
            "Every route, screen, and dataset scoped to six roles, from super-admin down to technician, using JWT claims and tenant-level row isolation.",
            "Three distinct maintenance lifecycles — breakdown reporting, preventive checklists, and annual preventive audits — each with its own state machine, assignment rules, and operator sign-off.",
            "Full Arabic/English support with RTL layout across the entire application, including date, numeral, and form-direction handling.",
            "A reporting layer with date-filtered PDF generation and trend analytics, replacing paper-based maintenance records.",
          ].map((f) => (
            <li key={f} className="flex gap-3 text-sm leading-relaxed text-mist">
              <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white/40" />
              {f}
            </li>
          ))}
        </ul>

        <ul className="mt-6 flex flex-wrap gap-2">
          {[
            "React",
            "React Native",
            "Redux Toolkit",
            "Node.js",
            "Express",
            "PostgreSQL",
            "Supabase",
            "WatermelonDB",
            "JWT",
          ].map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a
            href="https://mgc-asset-management.vercel.app/login"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Open live demo
          </a>
          <div className="font-mono text-sm text-mist">
            Employee ID <span className="text-white">DEMO-001</span> · Password{" "}
            <span className="text-white">demo1234</span>
          </div>
        </div>

        {/* Challenges */}
        <div className="mt-10">
          <h4 className="font-display text-lg font-semibold">Problems worth mentioning</h4>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {CHALLENGES.map((c) => (
              <div key={c.title} className="rounded-xl border border-line bg-panel2/60 p-5">
                <p className="font-mono text-sm text-white">{c.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-mist">{c.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Screenshots */}
        <div className="mt-10">
          <h4 className="font-display text-lg font-semibold">Screens</h4>
          <p className="mt-2 text-xs text-mist">Demo account and sample data.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WEB_SHOTS.map((s) => (
              <Shot key={s.src} {...s} />
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {MOBILE_SHOTS.map((s) => (
              <Shot key={s.src} {...s} tall />
            ))}
          </div>
        </div>
      </Reveal>

      {/* MediScan — second project */}
      <Reveal delay={0.1} className="glow-card mt-8 p-6 md:p-10">
        <span className="chip border-white/40 text-mist">// 02</span>
        <h3 className="mt-6 font-display text-2xl font-semibold md:text-3xl">MediScan</h3>
        <p className="mt-3 max-w-3xl text-mist">
          A FastAPI service that turns free-text symptoms into a structured
          triage result — urgency level and specialist routing — using LLaMA 3.3
          via Groq, with schema validation on the model's response. One API
          serves both a Next.js web client and a Flutter mobile app, with
          results stored in Supabase Postgres.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {["FastAPI", "LLaMA 3.3 / Groq", "Next.js", "Flutter", "Supabase Postgres"].map(
            (t) => (
              <li key={t} className="chip">
                {t}
              </li>
            )
          )}
        </ul>
        <a
          href="https://github.com/mustafasaleem22/mediscan"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost mt-6 inline-block"
        >
          View code →
        </a>
      </Reveal>

      {/* More projects */}
      {MORE.map((p, i) => (
        <Reveal key={p.title} delay={0.1} className="glow-card mt-8 p-6 md:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="chip border-white/40 text-mist">
              // {String(i + 3).padStart(2, "0")}
            </span>
            <span className="chip">{p.tag}</span>
          </div>
          <h3 className="mt-6 font-display text-2xl font-semibold md:text-3xl">{p.title}</h3>
          <p className="mt-3 max-w-3xl text-mist">{p.summary}</p>
          <ul className={`mt-5 max-w-3xl space-y-3 ${p.points.length ? "" : "hidden"}`}>
            {p.points.map((f) => (
              <li key={f} className="flex gap-3 text-sm leading-relaxed text-mist">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-white/40" />
                {f}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2">
            {p.stack.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          {p.href && (
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost mt-6 inline-block"
            >
              {p.cta}
            </a>
          )}
        </Reveal>
      ))}
    </section>
  );
}
