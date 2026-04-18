import { venueCards } from "./VenueSection.data";
import {
  FaBuilding,
  FaCamera,
  FaClipboardCheck,
  FaCoffee,
  FaLandmark,
  FaMicrophone,
  FaShieldAlt,
  FaUsers,
} from "react-icons/fa";
import type { IconType } from "react-icons";

const venueIconMap: Record<string, IconType> = {
  registration: FaClipboardCheck,
  plenaryHall: FaLandmark,
  exhibitionHall: FaBuilding,
  seminarRooms: FaMicrophone,
  roundtableRooms: FaUsers,
  networkingLounge: FaCoffee,
  mediaZone: FaCamera,
  vipLounge: FaShieldAlt,
};

export function VenueSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-12">
          <h2 className="font-headline text-4xl mb-2">The Grand Venue</h2>
          <p className="text-tertiary">Bangabandhu International Conference Center (BICC)</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {venueCards.map((card) => {
            const Icon = venueIconMap[card.iconKey] ?? FaBuilding;

            return (
              <div key={card.title} className="bg-surface-container p-6 border border-outline-variant/10 group hover:border-tertiary transition-colors">
                <Icon className="text-[3rem] text-tertiary mb-5" />
                <div className="font-bold">{card.title}</div>
                <p className="text-xs text-on-surface-variant mt-2">{card.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
