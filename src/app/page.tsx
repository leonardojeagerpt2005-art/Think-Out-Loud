import { skills } from "../features/landing/skills";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-14 sm:px-10 sm:py-20">
      <header className="rounded-3xl border border-violet-400/30 bg-linear-to-br from-violet-950 to-slate-900 px-6 py-12 sm:px-12 sm:py-16">
        <h1 lang="en" className="max-w-3xl text-5xl font-bold tracking-tight text-white sm:text-7xl">
          Think Out Loud
        </h1>
        <p lang="en" className="mt-5 text-xl font-medium text-violet-200 sm:text-2xl">
          Don’t just learn English. Think in English.
        </p>
        <p className="mt-4 max-w-xl leading-relaxed text-slate-200">
          Cinco formas de practicar inglés. La primera unidad A1 se centrará en presentaciones y rutinas cotidianas.
        </p>
        <a
          href="#skills"
          className="mt-8 inline-flex min-h-11 items-center rounded-full bg-violet-200 px-5 font-semibold text-violet-950 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-200"
        >
          Explorar las habilidades
        </a>
      </header>

      <section aria-labelledby="skills" className="mt-12">
        <h2 id="skills" tabIndex={-1} className="text-3xl font-semibold tracking-tight text-white">
          Habilidades
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map(({ name, color, description }) => (
            <li key={name} className="rounded-2xl border border-slate-700 bg-slate-900 p-6">
              <h3 lang="en" className={`text-xl font-semibold ${color}`}>{name}</h3>
              <p className="mt-2 leading-relaxed text-slate-300">{description}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
