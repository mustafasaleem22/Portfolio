import Reveal from "./Reveal.jsx";

const LINKS = [
  { label: "Email", value: "mustafasaleem244@gmail.com", href: "mailto:mustafasaleem244@gmail.com" },
  { label: "Phone", value: "+966 557784371", href: "tel:+966557784371" },
  { label: "GitHub", value: "github.com/mustafasaleem22", href: "https://github.com/mustafasaleem22" },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mustafa-saleem-b16196259",
    href: "https://linkedin.com/in/mustafa-saleem-b16196259",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-pad pb-32">
      <Reveal>
        <span className="eyebrow mb-6">// contact</span>
        <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight md:text-4xl">
          Open to React Native and full-stack roles, and freelance work.
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 grid gap-4 sm:grid-cols-2">
        {LINKS.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="glow-card flex items-center justify-between p-5"
          >
            <span className="font-mono text-xs text-mist">{l.label}</span>
            <span className="text-sm text-white">{l.value}</span>
          </a>
        ))}
      </Reveal>

      <p className="mt-16 text-xs text-mist/60">© {new Date().getFullYear()} Mustafa Saleem.</p>
    </section>
  );
}
