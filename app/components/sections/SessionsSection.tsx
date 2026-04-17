export function SessionsSection() {
  return (
    <section className="py-24 bg-surface-container">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-headline text-4xl text-center mb-12">Session Typology</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            ["Plenary Sessions", "High-level addresses with all summit delegates present."],
            ["Keynote Speeches", "Visionary talks by global development pioneers."],
            ["Technical Panels", "Deep-dives into specific sectoral engineering and logic."],
            ["Fire-side Chats", "Informal, intimate dialogues with industry titans."],
            ["Masterclasses", "Practical skill-sharing led by elite practitioners."],
            ["Bilateral Summits", "Diplomatic exchanges between country representatives."],
            ["Innovation Pitches", "Startups presenting to VC and impact investors."],
            ["Roundtable Luncheons", "Networking while exploring sector-specific policies."],
            ["Consensus Fora", "Drafting of final summit declarations and goals."],
            ["Networking Galas", "Cultural celebrations and social bridge building."],
          ].map(([title, body]) => (
            <div key={title} className="bg-surface-variant p-4 rounded-xl border border-tertiary/20 flex flex-col items-center text-center w-64">
              <span className="font-bold text-tertiary mb-2">{title}</span>
              <p className="text-xs text-on-surface-variant">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
