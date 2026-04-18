import { FaBullseye, FaCoins, FaUniversity } from "react-icons/fa";
import type { IconType } from "react-icons";
import { pillars } from "./PillarsSection.data";

const pillarIconMap: Record<string, IconType> = {
  developmentExpo: FaBullseye,
  policySummit: FaUniversity,
  investmentPlatform: FaCoins,
};

export function PillarsSection() {
  return (
    <section className="py-24 bg-surface-container">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar) => {
            const Icon = pillarIconMap[pillar.iconKey] ?? FaBullseye;

            return (
              <div key={pillar.title} className="bg-primary-container p-10 border-t-4 border-tertiary group hover:bg-surface-container-highest transition-all">
                <Icon className="text-tertiary text-6xl mb-6" />
                <h3 className="font-headline text-3xl font-bold mb-4">{pillar.title}</h3>
                <p className="text-on-surface-variant">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
