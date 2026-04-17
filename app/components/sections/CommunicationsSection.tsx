export function CommunicationsSection() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-headline text-4xl mb-16 text-center">Strategic Communications Timeline</h2>
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-headline text-2xl text-tertiary mb-6 pb-2 border-b border-tertiary/30">Pre-Event Phase</h3>
            <ul className="space-y-4 text-on-surface-variant">
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> National TV Media Campaigns</li>
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> International Diplomatic Outreach</li>
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Speaker Announcement Series</li>
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Digital Registration Portal</li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-2xl text-tertiary mb-6 pb-2 border-b border-tertiary/30">During Event</h3>
            <ul className="space-y-4 text-on-surface-variant">
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Live Global Broadcasts</li>
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Real-time Social Media Updates</li>
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Press Conferences (Daily)</li>
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> VIP Interview Segments</li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline text-2xl text-tertiary mb-6 pb-2 border-b border-tertiary/30">Post-Event Analysis</h3>
            <ul className="space-y-4 text-on-surface-variant">
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Summit Outcomes Publication</li>
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Impact Assessment Report</li>
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Project Matchmaking Follow-ups</li>
              <li className="flex gap-3"><span className="material-symbols-outlined text-secondary text-sm">check_circle</span> Documentary Premiere</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
