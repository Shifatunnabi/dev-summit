import {
  FaAward,
  FaBook,
  FaChartLine,
  FaCloudUploadAlt,
  FaFileAlt,
  FaGavel,
  FaGlobe,
  FaHandshake,
  FaHistory,
  FaTasks,
  FaUserShield,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import { coreDeliverables } from "./DeliverablesSection.data";

const deliverableIconMap: Record<string, IconType> = {
  policyPaper: FaFileAlt,
  forecastModel: FaChartLine,
  communique: FaGlobe,
  partnershipDirectory: FaHandshake,
  projectRepository: FaCloudUploadAlt,
  accreditation: FaUserShield,
  catalogue: FaBook,
  actionPlan: FaTasks,
  archive: FaHistory,
  charter: FaGavel,
  awards: FaAward,
};

export function DeliverablesSection() {
  return (
    <section className="py-24 bg-surface-container">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-headline text-4xl mb-12 border-l-4 border-tertiary pl-6">Core Deliverables</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreDeliverables.map((deliverable) => {
            const Icon = deliverableIconMap[deliverable.iconKey] ?? FaFileAlt;

            return (
              <div key={deliverable.title} className="bg-surface-container-high border border-outline-variant/20 p-6 rounded-xl hover:border-tertiary/60 transition-colors">
                <Icon className="text-tertiary text-3xl mb-4" />
                <p className="text-sm font-semibold leading-relaxed">{deliverable.title}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
