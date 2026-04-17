export function ThemesSection() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl mb-4">Thematic Clusters</h2>
          <p className="text-tertiary font-label uppercase tracking-widest">Focus Areas for 2026</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            "Health",
            "Education",
            "Climate",
            "Energy",
            "Logistics",
            "Agriculture",
            "Finance",
            "Digital Gov",
            "Women",
            "Trade",
            "Urban",
            "Culture",
          ].map((theme) => (
            <div key={theme} className="bg-secondary-container/20 border border-secondary-container/30 px-6 py-4 rounded-full text-center hover:bg-secondary-container transition-colors cursor-default group">
              <span className="font-bold text-on-surface group-hover:text-white">{theme}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
