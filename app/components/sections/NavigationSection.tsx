export function NavigationSection() {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#0A1628]/60 backdrop-blur-xl transition-all duration-300 ease-in-out h-20">
      <nav className="max-w-7xl mx-auto px-8 flex justify-between items-center h-full">
        <div className="text-2xl font-bold font-headline text-[#D4A017]">DSB 2026</div>
        <div className="hidden md:flex gap-10">
          <a className="font-headline tracking-tight text-[#D4A017] border-b-2 border-[#D4A017] pb-1" href="#">Overview</a>
          <a className="font-headline tracking-tight text-white/80 hover:text-white transition-colors" href="#">Program</a>
          <a className="font-headline tracking-tight text-white/80 hover:text-white transition-colors" href="#">Themes</a>
          <a className="font-headline tracking-tight text-white/80 hover:text-white transition-colors" href="#">Participate</a>
        </div>
        <div className="flex items-center gap-6">
          <span className="material-symbols-outlined text-[#D4A017] cursor-pointer">language</span>
          <button className="bg-tertiary text-on-tertiary px-6 py-2 rounded-lg font-bold hover:scale-105 transition-transform">Register</button>
        </div>
      </nav>
    </header>
  );
}
