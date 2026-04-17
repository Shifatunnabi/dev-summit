export function ParticipationSection() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-headline text-4xl mb-12 text-center">Participation Tiers</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-surface-container-high p-6 border-l-8 border-tertiary">
            <span className="text-xl font-bold">Host Nation Partners</span>
            <span className="text-tertiary font-bold">Strategic Invitation</span>
          </div>
          <div className="flex justify-between items-center bg-surface-container-high p-6 border-l-8 border-secondary-container">
            <span className="text-xl font-bold">Development Partners</span>
            <span className="text-on-surface-variant">Tier I NGO & Intergovernmental</span>
          </div>
          <div className="flex justify-between items-center bg-surface-container-high p-6 border-l-8 border-outline-variant">
            <span className="text-xl font-bold">Corporate Sponsors</span>
            <span className="text-on-surface-variant">Private Sector Leaders</span>
          </div>
          <div className="flex justify-between items-center bg-surface-container-high p-6 border-l-4 border-outline-variant/50">
            <span className="text-lg">Exhibitors</span>
            <span className="text-on-surface-variant">Standard Portal Access</span>
          </div>
          <div className="flex justify-between items-center bg-surface-container-high p-6 border-l-4 border-outline-variant/50">
            <span className="text-lg">Delegates</span>
            <span className="text-on-surface-variant">Global Access Pass</span>
          </div>
          <div className="flex justify-between items-center bg-surface-container-high p-6 border-l-4 border-outline-variant/50 opacity-80">
            <span className="text-lg">Media</span>
            <span className="text-on-surface-variant">Accredited Hub Access</span>
          </div>
        </div>
        <div className="mt-16 bg-surface-container p-8 border border-tertiary/20 rounded flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-2xl font-headline italic">Join as a Premier Sponsor</div>
          <button className="bg-tertiary text-on-tertiary px-8 py-3 font-bold rounded">Get Sponsorship Prospectus</button>
        </div>
      </div>
    </section>
  );
}
