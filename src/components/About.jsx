import Reveal from "./Reveal.jsx";

export default function About() {
  return (
    <section id="about" className="section-pad">
      <Reveal>
        <span className="eyebrow mb-6">// about</span>
      </Reveal>
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl font-semibold leading-tight md:text-4xl">
            Self-taught, shipped,
            <br />
            still building.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-mist">
          <p>
            I'm a full-stack engineer based in Riyadh, and the sole developer of
            a multi-tenant industrial maintenance ERP — web app, React Native
            mobile client, and backend — built end to end on commission for a
            Saudi industrial operation and currently in production.
          </p>
          <p>
            I'm strongest in systems built for real operating conditions:
            offline-first data sync, role-scoped access across an
            organisation, and bilingual Arabic/English interfaces built for
            field technicians, not office workers. I'm self-taught, a BCA
            graduate from LNCT University, Bhopal, and looking for a React
            Native or full-stack role, plus freelance work.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
