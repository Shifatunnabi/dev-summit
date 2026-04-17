export function VenueSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-12">
          <h2 className="font-headline text-4xl mb-2">The Grand Venue</h2>
          <p className="text-tertiary">Bangabandhu International Conference Center (BICC)</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-surface-container p-6 border border-outline-variant/10 group hover:border-tertiary transition-colors">
            <div className="text-tertiary font-headline text-3xl mb-2">Zone A</div>
            <span className="material-symbols-outlined text-on-surface-variant mb-4">account_balance</span>
            <div className="font-bold">Hall of Fame</div>
            <p className="text-xs text-on-surface-variant mt-2">Opening Plenary & State Events</p>
          </div>
          <div className="bg-surface-container p-6 border border-outline-variant/10 group hover:border-tertiary transition-colors">
            <div className="text-tertiary font-headline text-3xl mb-2">Zone B</div>
            <span className="material-symbols-outlined text-on-surface-variant mb-4">meeting_room</span>
            <div className="font-bold">Celebrity Room</div>
            <p className="text-xs text-on-surface-variant mt-2">Bilateral Negotiation Suite</p>
          </div>
          <div className="bg-surface-container p-6 border border-outline-variant/10 group hover:border-tertiary transition-colors">
            <div className="text-tertiary font-headline text-3xl mb-2">Zone C</div>
            <span className="material-symbols-outlined text-on-surface-variant mb-4">analytics</span>
            <div className="font-bold">Harmony</div>
            <p className="text-xs text-on-surface-variant mt-2">Main Exhibition Arena</p>
          </div>
          <div className="bg-surface-container p-6 border border-outline-variant/10 group hover:border-tertiary transition-colors">
            <div className="text-tertiary font-headline text-3xl mb-2">Zone D</div>
            <span className="material-symbols-outlined text-on-surface-variant mb-4">forum</span>
            <div className="font-bold">Carnival</div>
            <p className="text-xs text-on-surface-variant mt-2">Thematic Discussion Floor</p>
          </div>
          <div className="bg-surface-container p-6 border border-outline-variant/10 group hover:border-tertiary transition-colors">
            <div className="text-tertiary font-headline text-3xl mb-2">Zone E</div>
            <span className="material-symbols-outlined text-on-surface-variant mb-4">school</span>
            <div className="font-bold">Milky Way</div>
            <p className="text-xs text-on-surface-variant mt-2">Interactive Workshops</p>
          </div>
          <div className="bg-surface-container p-6 border border-outline-variant/10 group hover:border-tertiary transition-colors">
            <div className="text-tertiary font-headline text-3xl mb-2">Zone F</div>
            <span className="material-symbols-outlined text-on-surface-variant mb-4">restaurant</span>
            <div className="font-bold">Lounge Area</div>
            <p className="text-xs text-on-surface-variant mt-2">Gourmet Networking Space</p>
          </div>
          <div className="bg-surface-container p-6 border border-outline-variant/10 group hover:border-tertiary transition-colors">
            <div className="text-tertiary font-headline text-3xl mb-2">Zone G</div>
            <span className="material-symbols-outlined text-on-surface-variant mb-4">podcasts</span>
            <div className="font-bold">Media Plaza</div>
            <p className="text-xs text-on-surface-variant mt-2">Live Broadcasting Wing</p>
          </div>
          <div className="bg-surface-container p-6 border border-outline-variant/10 group hover:border-tertiary transition-colors">
            <div className="text-tertiary font-headline text-3xl mb-2">Zone H</div>
            <span className="material-symbols-outlined text-on-surface-variant mb-4">security</span>
            <div className="font-bold">VVIP Suite</div>
            <p className="text-xs text-on-surface-variant mt-2">Head of State Protocol Room</p>
          </div>
        </div>
      </div>
    </section>
  );
}
