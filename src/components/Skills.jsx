import Reveal from "./Reveal.jsx";

const GROUPS = [
  {
    name: "Mobile",
    items: ["React Native", "WatermelonDB (offline sync)", "Flutter"],
  },
  {
    name: "Web",
    items: ["React", "Vite", "Tailwind CSS", "Next.js", "Redux Toolkit", "react-i18next", "Recharts"],
  },
  {
    name: "Backend",
    items: ["Node.js", "Express", "FastAPI", "Streamlit", "Pydantic", "Knex.js", "JWT auth", "PDFKit"],
  },
  {
    name: "Data",
    items: ["PostgreSQL", "Supabase (DB & storage)", "Firebase"],
  },
  {
    name: "Tools",
    items: ["Git", "GitHub Actions", "Render", "Vercel", "Python", "pytest", "Gemini / Groq APIs"],
  },
];

export default function Skills() {
  return (
    <section id="stack" className="section-pad">
      <Reveal>
        <span className="eyebrow mb-6">// stack</span>
        <h2 className="font-display text-3xl font-semibold md:text-4xl">
          What I actually use
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GROUPS.map((g, i) => (
          <Reveal as="div" key={g.name} delay={Math.min(i * 0.06, 0.24)} className="glow-card p-6">
            <span className="font-mono text-xs text-mist">
              // group {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-display text-lg font-semibold">{g.name}</h3>
            <ul className="mt-4 space-y-2">
              {g.items.map((item) => (
                <li key={item} className="text-sm text-mist">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
