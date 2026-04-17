export function PillarsSection() {
  return (
    <section className="py-24 bg-surface-container">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-primary-container p-10 border-t-4 border-tertiary group hover:bg-surface-container-highest transition-all">
            <span className="material-symbols-outlined text-tertiary text-5xl mb-6">workspace_premium</span>
            <h3 className="font-headline text-3xl font-bold mb-4">Development Expo</h3>
            <p className="text-on-surface-variant">A curated exhibition of 200+ transformative projects and sustainable technologies.</p>
          </div>
          <div className="bg-primary-container p-10 border-t-4 border-tertiary group hover:bg-surface-container-highest transition-all">
            <span className="material-symbols-outlined text-tertiary text-5xl mb-6">groups_3</span>
            <h3 className="font-headline text-3xl font-bold mb-4">Policy Summit</h3>
            <p className="text-on-surface-variant">High-level ministerial dialogues focused on the 2030 and 2041 national visions.</p>
          </div>
          <div className="bg-primary-container p-10 border-t-4 border-tertiary group hover:bg-surface-container-highest transition-all">
            <span className="material-symbols-outlined text-tertiary text-5xl mb-6">hub</span>
            <h3 className="font-headline text-3xl font-bold mb-4">Investment Platform</h3>
            <p className="text-on-surface-variant">Direct match-making between international donors and local implementing partners.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
