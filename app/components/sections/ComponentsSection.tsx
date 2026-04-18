import { coreComponents } from "./ComponentsSection.data";
import {
  FaBroadcastTower,
  FaComments,
  FaHandshake,
  FaLandmark,
  FaTools,
  FaUsers,
  FaUtensils,
  FaChalkboardTeacher,
} from "react-icons/fa";
import type { IconType } from "react-icons";

const componentIconMap: Record<string, IconType> = {
  exhibition: FaLandmark,
  seminars: FaChalkboardTeacher,
  workshops: FaTools,
  plenary: FaUsers,
  roundtable: FaComments,
  galaDinner: FaUtensils,
  b2b: FaHandshake,
  mediaHub: FaBroadcastTower,
};

export function ComponentsSection() {
  return (
    <section className="py-24 bg-surface banknote-texture">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-headline text-4xl mb-12 border-l-4 border-tertiary pl-6">Core Components</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {coreComponents.map((component) => {
            const Icon = componentIconMap[component.iconKey] ?? FaLandmark;

            return (
              <div key={component.title} className="bg-surface-container-high p-8 border-t-2 border-secondary-container group hover:bg-surface-variant transition-colors">
                <Icon className="text-[3rem] text-tertiary mb-4 group-hover:text-tertiary transition-colors" />
                <h3 className="font-headline text-xl text-on-surface-variant font-bold">{component.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
