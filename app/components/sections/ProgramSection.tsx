import { programTheme, timelineDays } from "./ProgramSection.data";

export function ProgramSection() {
  return (
    <section className="pb-24 bg-surface-container-low relative">
      <div className="mb-16 w-full bg-linear-to-r from-surface-container-lowest via-surface to-surface-container-lowest border-y border-on-surface/15 py-14">
        <div className="max-w-7xl mx-auto px-8 md:px-10">
          <p className="text-center font-label uppercase tracking-[0.35em] text-tertiary text-xs md:text-sm mb-5">{programTheme.label}</p>
          <h3 className="text-center font-headline text-5xl md:text-8xl leading-[0.9] font-bold text-on-surface">
            {programTheme.headlineBefore}{" "}
            <span className="italic bg-linear-to-r from-tertiary via-[#d8ca61] to-secondary bg-clip-text text-transparent">{programTheme.headlineAccent}</span>{" "}
            {programTheme.headlineAfter}
          </h3>
          <p className="text-center mt-6 text-sm md:text-lg text-on-surface-variant">
            {programTheme.subline}
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-headline text-4xl text-center mb-16 text-tertiary">Summit Timeline</h2>
        <div className="grid md:grid-cols-3 gap-0 relative">
          <div className="absolute top-1/2 left-0 w-full h-px bg-tertiary/20 hidden md:block"></div>
          {timelineDays.map((day) => (
            <div key={day.dayBadge} className={`bg-surface-container-highest p-8 relative z-10 m-2 ${day.cardBorderClass}`}>
              <div className="flex justify-between items-start mb-6">
                <div className={`h-24 w-24 shrink-0 flex flex-col items-center justify-center rounded-2xl ${day.dateBoxClass}`}>
                  <span className="font-label text-4xl font-bold leading-none">{day.dateNumber}</span>
                  <span className="font-label text-base font-semibold leading-none mt-1 tracking-wide">{day.month}</span>
                </div>
                <span className={`px-4 py-2 text-xs rounded-full font-label font-bold tracking-wide ${day.badgeClass}`}>{day.dayBadge}</span>
              </div>
              <h4 className="font-headline text-2xl font-bold mb-4">{day.title}</h4>
              <p className="text-sm text-on-surface-variant mb-4">{day.description}</p>
              <ul className={`text-xs space-y-2 ${day.bulletClass}`}>
                {day.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
