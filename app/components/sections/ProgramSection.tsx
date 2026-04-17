export function ProgramSection() {
  return (
    <section className="py-24 bg-surface-container-low relative">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-headline text-4xl text-center mb-16 text-tertiary">Summit Timeline</h2>
        <div className="grid md:grid-cols-3 gap-0 relative">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-tertiary/20 hidden md:block"></div>
          <div className="bg-surface-container-highest p-8 relative z-10 border-t-4 border-tertiary m-2">
            <div className="flex justify-between items-center mb-6">
              <span className="font-label text-tertiary font-bold">DAY 01</span>
              <span className="bg-tertiary/20 text-tertiary px-3 py-1 text-xs rounded">OCT 14</span>
            </div>
            <h4 className="font-headline text-2xl font-bold mb-4">Inauguration</h4>
            <p className="text-sm text-on-surface-variant mb-4">Grand opening by the Head of Government and ministerial keynotes.</p>
            <ul className="text-xs space-y-2 text-tertiary">
              <li>• Protocol Reception</li>
              <li>• Keynote Address</li>
            </ul>
          </div>
          <div className="bg-surface-container-highest p-8 relative z-10 border-t-4 border-secondary-container m-2">
            <div className="flex justify-between items-center mb-6">
              <span className="font-label text-secondary font-bold">DAY 02</span>
              <span className="bg-secondary-container/20 text-secondary px-3 py-1 text-xs rounded">OCT 15</span>
            </div>
            <h4 className="font-headline text-2xl font-bold mb-4">Strategic Sessions</h4>
            <p className="text-sm text-on-surface-variant mb-4">Parallel technical thematic sessions and bilateral meetings.</p>
            <ul className="text-xs space-y-2 text-secondary">
              <li>• Sectoral Dialogues</li>
              <li>• Technical Workshops</li>
            </ul>
          </div>
          <div className="bg-surface-container-highest p-8 relative z-10 border-t-4 border-tertiary m-2">
            <div className="flex justify-between items-center mb-6">
              <span className="font-label text-tertiary font-bold">DAY 03</span>
              <span className="bg-tertiary/20 text-tertiary px-3 py-1 text-xs rounded">OCT 16</span>
            </div>
            <h4 className="font-headline text-2xl font-bold mb-4">Consensus</h4>
            <p className="text-sm text-on-surface-variant mb-4">Adoption of the Summit Declaration and Closing Ceremony.</p>
            <ul className="text-xs space-y-2 text-tertiary">
              <li>• Policy Declaration</li>
              <li>• Awards Ceremony</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
