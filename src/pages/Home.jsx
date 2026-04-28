const sections = [
  'Trending agora',
  'Continuar assistindo',
  'Top Rated',
  'Séries em alta',
];

function Home() {
  return (
    <div className="space-y-8">
      <section className="glass relative overflow-hidden rounded-3xl p-8">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-violet-200">Original LiquidGlass</p>
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">
            Experiência premium de streaming com estética vidro líquido
          </h1>
          <p className="text-sm text-slate-200 sm:text-base">
            Home inicial pronta para evoluir com hero rotativo, recomendações dinâmicas e integrações
            com API de catálogo.
          </p>
          <button
            type="button"
            className="rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
          >
            Explorar catálogo
          </button>
        </div>
      </section>

      {sections.map((title) => (
        <section key={title} className="space-y-3">
          <h2 className="text-lg font-semibold text-violet-100">{title}</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, idx) => (
              <article
                key={`${title}-${idx + 1}`}
                className="glass animate-float h-36 rounded-2xl p-4 transition hover:scale-[1.02]"
              >
                <div className="h-full rounded-xl bg-gradient-to-br from-violet-500/30 to-cyan-300/20" />
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default Home;
