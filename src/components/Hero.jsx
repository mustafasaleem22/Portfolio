import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !ref.current) return;

    const items = ref.current.querySelectorAll("[data-hero-item]");
    gsap.fromTo(
      items,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <section id="top" className="relative h-[170vh] overflow-hidden">
      {/* PLACEHOLDER: replace bg with your own photo at /public/headshot.jpg */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(7,6,11,0.15) 0%, rgba(7,6,11,0.55) 55%, #07060b 100%), url('/headshot.jpg')",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_0%,rgba(255,255,255,0.08)_0%,transparent_70%)]" />

      {/* Text sits only in the first viewport-height of this taller section,
          scrolls away normally, leaving the remaining height as pure fixed
          backdrop before the next section covers it. */}
      <div className="relative flex min-h-screen items-end pt-24">
        <div ref={ref} className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 md:px-10">
          <span data-hero-item className="eyebrow mb-6">// available for hire — riyadh / remote</span>
          <h1
            data-hero-item
            className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl"
          >
            Mustafa Saleem
          </h1>
          <p data-hero-item className="mt-4 max-w-xl text-lg text-mist md:text-xl">
            Full-stack & mobile developer. I build React and React Native products,
            end to end, from the database up.
          </p>
          <div data-hero-item className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://mgc-asset-management.vercel.app/login"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View MGCOps demo
            </a>
            <a href="/cv.pdf" download="Mustafa_Saleem_CV.pdf" className="btn-ghost">
              Download CV
            </a>
            <a href="#contact" className="btn-ghost">
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
