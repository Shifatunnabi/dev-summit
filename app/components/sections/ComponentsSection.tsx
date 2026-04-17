export function ComponentsSection() {
  return (
    <section className="py-24 bg-surface banknote-texture">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-headline text-4xl mb-12 border-l-4 border-tertiary pl-6">Core Components</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-surface-container-high p-8 border-t-2 border-secondary-container group hover:bg-surface-variant transition-colors">
            <div className="text-5xl font-extrabold text-on-surface/5 mb-4 group-hover:text-tertiary/10 transition-colors">E</div>
            <h3 className="font-headline text-xl text-tertiary font-bold">Exhibition</h3>
          </div>
          <div className="bg-surface-container-high p-8 border-t-2 border-secondary-container group hover:bg-surface-variant transition-colors">
            <div className="text-5xl font-extrabold text-on-surface/5 mb-4 group-hover:text-tertiary/10 transition-colors">S</div>
            <h3 className="font-headline text-xl text-tertiary font-bold">Seminars</h3>
          </div>
          <div className="bg-surface-container-high p-8 border-t-2 border-secondary-container group hover:bg-surface-variant transition-colors">
            <div className="text-5xl font-extrabold text-on-surface/5 mb-4 group-hover:text-tertiary/10 transition-colors">W</div>
            <h3 className="font-headline text-xl text-tertiary font-bold">Workshops</h3>
          </div>
          <div className="bg-surface-container-high p-8 border-t-2 border-secondary-container group hover:bg-surface-variant transition-colors">
            <div className="text-5xl font-extrabold text-on-surface/5 mb-4 group-hover:text-tertiary/10 transition-colors">P</div>
            <h3 className="font-headline text-xl text-tertiary font-bold">Plenary</h3>
          </div>
          <div className="bg-surface-container-high p-8 border-t-2 border-secondary-container group hover:bg-surface-variant transition-colors">
            <div className="text-5xl font-extrabold text-on-surface/5 mb-4 group-hover:text-tertiary/10 transition-colors">R</div>
            <h3 className="font-headline text-xl text-tertiary font-bold">Roundtable</h3>
          </div>
          <div className="bg-surface-container-high p-8 border-t-2 border-secondary-container group hover:bg-surface-variant transition-colors">
            <div className="text-5xl font-extrabold text-on-surface/5 mb-4 group-hover:text-tertiary/10 transition-colors">G</div>
            <h3 className="font-headline text-xl text-tertiary font-bold">Gala Dinner</h3>
          </div>
          <div className="bg-surface-container-high p-8 border-t-2 border-secondary-container group hover:bg-surface-variant transition-colors">
            <div className="text-5xl font-extrabold text-on-surface/5 mb-4 group-hover:text-tertiary/10 transition-colors">B</div>
            <h3 className="font-headline text-xl text-tertiary font-bold">B2B Meets</h3>
          </div>
          <div className="bg-surface-container-high p-8 border-t-2 border-secondary-container group hover:bg-surface-variant transition-colors">
            <div className="text-5xl font-extrabold text-on-surface/5 mb-4 group-hover:text-tertiary/10 transition-colors">M</div>
            <h3 className="font-headline text-xl text-tertiary font-bold">Media Hub</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
