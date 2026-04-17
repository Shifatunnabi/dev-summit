export function AboutSection() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="font-headline text-4xl md:text-5xl text-on-surface font-bold leading-tight mb-8">
            Bangladesh's Development <br />
            <span className="text-tertiary">Ecosystem Under One Roof</span>
          </h2>
          <div className="prestige-divider mb-8 !bg-left"></div>
          <p className="text-on-surface-variant text-lg leading-relaxed">
            The 2026 Summit serves as the ultimate nexus for policy makers, global investors, and development practitioners. It is designed to bridge the gap between abstract policy and tangible grassroots execution.
          </p>
        </div>
        <div className="space-y-6">
          <div className="bg-surface-container-high p-8 border-l-4 border-secondary-container rounded-r-lg">
            <h3 className="font-headline text-2xl text-tertiary mb-2">Showcase</h3>
            <p className="text-on-surface-variant">Unveiling innovative solutions that have scaled nationwide success.</p>
          </div>
          <div className="bg-surface-container-high p-8 border-l-4 border-secondary-container rounded-r-lg">
            <h3 className="font-headline text-2xl text-tertiary mb-2">Knowledge</h3>
            <p className="text-on-surface-variant">Synthesizing data-driven insights from the world's leading experts.</p>
          </div>
          <div className="bg-surface-container-high p-8 border-l-4 border-secondary-container rounded-r-lg">
            <h3 className="font-headline text-2xl text-tertiary mb-2">Dialogue Platforms</h3>
            <p className="text-on-surface-variant">Closed-door sessions for multi-lateral diplomatic agreements.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
