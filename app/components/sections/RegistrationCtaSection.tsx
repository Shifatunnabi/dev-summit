export function RegistrationCtaSection() {
  return (
    <section className="py-24 bg-secondary-container">
      <div className="max-w-7xl mx-auto px-8 text-center">
        <p className="font-label uppercase tracking-widest text-on-secondary mb-4 font-bold">Secure Your Seat at the Table</p>
        <h2 className="font-headline text-5xl md:text-6xl text-white font-extrabold mb-10">Be Part of the National Dialogue</h2>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <button className="bg-white text-secondary-container px-12 py-5 rounded font-bold text-xl hover:scale-105 transition-transform">Register as Delegate</button>
          <button className="border-2 border-tertiary text-tertiary px-12 py-5 rounded font-bold text-xl hover:bg-tertiary/10 transition-all">Become a Sponsor</button>
        </div>
      </div>
    </section>
  );
}
