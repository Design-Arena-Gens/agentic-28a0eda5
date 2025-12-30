const films = [
  {
    title: "NEURAL BLOOM",
    year: "2024",
    role: "Writer / Director / AI Supervisor",
    description:
      "A speculative short tracing the memories of a botanist who trains an emergent intelligence to dream in color.",
    laurels: ["Tribeca Immersive Showcase", "Raindance Discovery Award"],
  },
  {
    title: "Atlas of Echoes",
    year: "2023",
    role: "Director",
    description:
      "Feature-length documentary blending machine hallucinations with hand-held vérité to chart the future of storytelling.",
    laurels: ["SXSW Spotlight", "IDFA Special Mention"],
  },
  {
    title: "Static Rain",
    year: "2022",
    role: "Cinematographer / AI Research",
    description:
      "Experimental hybrid using voice-driven diffusion renders to reimagine a city cut off from time.",
    laurels: ["Berlinale Forum Expanded"],
  },
];

const experiments = [
  {
    label: "Diffusion-driven Previz",
    detail:
      "Iterative scene planning that animates scripts with generative stills before principal photography.",
  },
  {
    label: "Real-time Stylization",
    detail:
      "Runs a custom GPU pipeline on set to blend live footage with neural textures for instant look-dev.",
  },
  {
    label: "Synthetic Casting",
    detail:
      "Combines volumetric scans and voice models to prototype characters, roles, and pacing before final casting.",
  },
];

const ethos = [
  {
    headline: "Cinema as Code & Craft",
    copy: "Every frame is composed twice—once with light, once with latent space. The goal isn’t automation, it’s amplification of emotion.",
  },
  {
    headline: "Human First Storytelling",
    copy: "AI is a collaborator. Scripts begin with lived research, interviews, and field recordings that ground the generated imagery.",
  },
  {
    headline: "Transparent Pipelines",
    copy: "From dataset provenance to ethical review, each project publishes a methodology note to keep the process accountable.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none fixed inset-0 -z-10 opacity-70">
        <div className="absolute left-1/2 top-1/4 h-[32rem] w-[32rem] -translate-x-1/2 transform rounded-full bg-gradient-to-br from-indigo-500/30 via-sky-400/20 to-violet-600/40 blur-3xl" />
        <div className="absolute -left-32 bottom-12 h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-blue-500/20 via-cyan-400/20 to-emerald-400/10 blur-3xl" />
      </div>

      <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-24 px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
        <section className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md lg:p-12">
            <div className="absolute -inset-1 rounded-[2.2rem] border border-indigo-500/30" />
            <span className="relative inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-200">
              Filmmaker · AI Cinema Pioneer
            </span>
            <h1 className="relative mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl">
              Avery Quinn crafts films with neural storytelling tools.
            </h1>
            <p className="relative mt-6 text-lg leading-relaxed text-slate-200/80 sm:text-xl">
              Merging documentary craft, narrative design, and machine
              intelligence, Avery builds cinematic worlds that feel handcrafted
              and machine-dreamed all at once. From feature docs to immersive
              installations, every project explores how AI can surface new
              emotional textures on screen.
            </p>
            <div className="relative mt-8 flex flex-wrap items-center gap-4 text-sm font-medium text-slate-100/90">
              <a
                href="https://vimeo.com"
                className="group inline-flex items-center gap-2 rounded-full bg-indigo-500/80 px-5 py-3 text-white transition hover:bg-indigo-400/90"
              >
                Watch the showreel
                <span className="text-indigo-200 transition group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-slate-100 transition hover:border-white/40 hover:text-white"
              >
                Book a collaboration
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-sm flex-col gap-6">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/15 via-white/5 to-transparent p-6 backdrop-blur">
              <div className="mb-6 text-sm uppercase tracking-[0.4em] text-slate-200/70">
                Current focus
              </div>
              <p className="text-lg font-medium text-white">
                Building a slate of AI films that balance intimacy with scale.
              </p>
              <p className="mt-4 text-sm text-slate-200/70">
                Exploring diffusion-driven previs, voice cloning for narrative
                prototyping, and ethical pipelines for synthetic performers.
              </p>
            </div>
            <div className="grid gap-4 rounded-3xl border border-white/10 bg-black/30 p-4 text-sm text-slate-100/80 backdrop-blur">
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.35em] text-indigo-200">
                  Latest premiere
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  “Neural Bloom” — Tribeca Immersive 2024
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.35em] text-indigo-200">
                  Representation
                </p>
                <p className="mt-2 text-base font-semibold text-white">
                  Aurora House · Experimental & Futures
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Selected Filmography
              </h2>
              <p className="mt-2 max-w-xl text-base text-slate-200/70">
                A hybrid slate of documentary, speculative fiction, and
                immersive experiences where algorithmic tools extend human
                intuition.
              </p>
            </div>
            <a
              href="https://letterboxd.com"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-indigo-200 transition hover:text-indigo-100"
            >
              Full credits on Letterboxd
              <span className="transition group-hover:translate-x-1">↗</span>
            </a>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {films.map((film) => (
              <article
                key={film.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/30 hover:bg-white/10"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-indigo-100/70">
                  <span>{film.year}</span>
                  <span>{film.role}</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-white">
                  {film.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-200/80">
                  {film.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-slate-200/70">
                  {film.laurels.map((laurel) => (
                    <li
                      key={laurel}
                      className="rounded-full border border-white/10 px-3 py-1"
                    >
                      {laurel}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="rounded-3xl border border-white/10 bg-black/40 p-8 backdrop-blur">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-200/80">
              Pipeline
            </span>
            <h2 className="mt-5 text-3xl font-semibold text-white sm:text-4xl">
              AI-integrated filmmaking, from sketch to final frame.
            </h2>
            <p className="mt-4 text-base text-slate-200/80">
              Each production combines on-location cinematography with
              purpose-built neural tooling. The process stays agile, iterative,
              and transparent for collaborators at every step.
            </p>
            <div className="mt-8 grid gap-4">
              {experiments.map((experiment) => (
                <div
                  key={experiment.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-200/90">
                    {experiment.label}
                  </p>
                  <p className="mt-3 text-sm text-slate-200/80">
                    {experiment.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6">
            {ethos.map((pillar) => (
              <div
                key={pillar.headline}
                className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur transition hover:border-white/30 hover:bg-white/20"
              >
                <h3 className="text-lg font-semibold text-white">
                  {pillar.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200/80">
                  {pillar.copy}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-sky-500/20 p-10 text-slate-100 backdrop-blur-lg sm:p-14"
        >
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-sky-400/20 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.4em] text-indigo-100/80">
                Collaborations & Representation
              </span>
              <h2 className="mt-4 max-w-xl text-3xl font-semibold text-white sm:text-4xl">
                Let’s build the next story that feels impossibly human and
                unmistakably new.
              </h2>
            </div>
            <div className="flex flex-col gap-3 text-sm font-medium text-indigo-100/90">
              <a
                href="mailto:hello@averyquinn.film"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3 transition hover:border-white/60 hover:text-white"
              >
                hello@averyquinn.film
              </a>
              <a
                href="https://instagram.com"
                className="inline-flex items-center gap-2 rounded-full border border-transparent px-5 py-3 transition hover:border-white/30 hover:text-white"
              >
                Instagram · @averyquinn.film
              </a>
              <a
                href="https://www.linkedin.com"
                className="inline-flex items-center gap-2 rounded-full border border-transparent px-5 py-3 transition hover:border-white/30 hover:text-white"
              >
                LinkedIn · Visionary Futures Collective
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
