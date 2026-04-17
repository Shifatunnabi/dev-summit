export function OutcomesSection() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row gap-16">
        <div className="md:w-1/3">
          <h2 className="font-headline text-5xl font-bold mb-6">Critical <br /><span className="text-tertiary">Outcomes</span></h2>
          <p className="text-on-surface-variant">The legacy of the 2026 Summit will be measured through these seven fundamental pillars of success.</p>
        </div>
        <div className="md:w-2/3 grid gap-4">
          {[
            "Official Dhaka Declaration on Sustainable Progress",
            "Multilateral Investment MoUs worth $5B+",
            "Launch of the National Development Data Dashboard",
            "Tech-Transfer Protocol with Global North Partners",
            "Climate Resilience Financing Framework 2030",
            "Rural Innovation Integration Roadmap",
            "Regional South-South Cooperation Charter",
          ].map((item, index) => (
            <div key={item} className="bg-primary-container p-6 flex gap-8 items-center border border-white/5">
              <span className="text-4xl font-headline text-tertiary">{String(index + 1).padStart(2, "0")}</span>
              <div className="text-lg font-medium">{item}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
