export function WhoAttendsSection() {
  return (
    <section className="py-24 bg-surface-container">
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 mb-16">
        <div>
          <h2 className="font-headline text-5xl font-bold mb-6">A Global Assemblage of <br /><span className="text-tertiary">Strategic Minds</span></h2>
          <p className="text-on-surface-variant text-lg">Drawing over 5,000 delegates from across the hemisphere to forge new developmental frontiers.</p>
        </div>
        <div className="flex flex-wrap gap-3 h-fit">
          <span className="bg-surface-variant px-5 py-2 rounded-lg border border-outline-variant/30 text-on-surface text-sm">Heads of State</span>
          <span className="bg-surface-variant px-5 py-2 rounded-lg border border-outline-variant/30 text-on-surface text-sm">Policy Architects</span>
          <span className="bg-surface-variant px-5 py-2 rounded-lg border border-outline-variant/30 text-on-surface text-sm">NGO Leaders</span>
          <span className="bg-surface-variant px-5 py-2 rounded-lg border border-outline-variant/30 text-on-surface text-sm">Tech Visionaries</span>
          <span className="bg-surface-variant px-5 py-2 rounded-lg border border-outline-variant/30 text-on-surface text-sm">Investors</span>
          <span className="bg-surface-variant px-5 py-2 rounded-lg border border-outline-variant/30 text-on-surface text-sm">Academics</span>
          <span className="bg-surface-variant px-5 py-2 rounded-lg border border-outline-variant/30 text-on-surface text-sm">Civil Society</span>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-8 bg-surface-container-highest p-10">
        <div className="text-center">
          <div className="text-4xl font-headline font-bold text-tertiary">5,000+</div>
          <div className="text-sm font-label uppercase tracking-tighter opacity-60">Delegates</div>
        </div>
        <div className="text-center border-l border-outline-variant/20">
          <div className="text-4xl font-headline font-bold text-tertiary">80+</div>
          <div className="text-sm font-label uppercase tracking-tighter opacity-60">Countries</div>
        </div>
        <div className="text-center border-l border-outline-variant/20">
          <div className="text-4xl font-headline font-bold text-tertiary">200+</div>
          <div className="text-sm font-label uppercase tracking-tighter opacity-60">Exhibitors</div>
        </div>
        <div className="text-center border-l border-outline-variant/20">
          <div className="text-4xl font-headline font-bold text-tertiary">150+</div>
          <div className="text-sm font-label uppercase tracking-tighter opacity-60">Sessions</div>
        </div>
      </div>
    </section>
  );
}
