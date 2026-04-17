export function FooterSection() {
  return (
    <footer className="bg-[#01132f] py-12 border-t border-[#D4A017]/15">
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <div className="text-xl font-bold font-headline text-[#D4A017] mb-6">DSB 2026</div>
          <p className="text-white/60 text-sm mb-6">Advancing Bangladesh's development agenda through collaboration, innovation, and strategic policy foresight.</p>
          <div className="flex gap-4">
            <span className="material-symbols-outlined text-white/40 hover:text-[#D4A017] cursor-pointer transition-colors">social_leaderboard</span>
            <span className="material-symbols-outlined text-white/40 hover:text-[#D4A017] cursor-pointer transition-colors">alternate_email</span>
            <span className="material-symbols-outlined text-white/40 hover:text-[#D4A017] cursor-pointer transition-colors">language</span>
          </div>
        </div>
        <div>
          <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Navigation</h4>
          <ul className="space-y-4 text-sm text-white/60 font-body">
            <li><a className="hover:text-[#D4A017] transition-colors" href="#">Program Schedule</a></li>
            <li><a className="hover:text-[#D4A017] transition-colors" href="#">Speaker List</a></li>
            <li><a className="hover:text-[#D4A017] transition-colors" href="#">Thematic Pillars</a></li>
            <li><a className="hover:text-[#D4A017] transition-colors" href="#">Exhibition Info</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Resources</h4>
          <ul className="space-y-4 text-sm text-white/60 font-body">
            <li><a className="hover:text-[#D4A017] transition-colors" href="#">Privacy Policy</a></li>
            <li><a className="hover:text-[#D4A017] transition-colors" href="#">Terms of Service</a></li>
            <li><a className="hover:text-[#D4A017] transition-colors" href="#">Press Kit</a></li>
            <li><a className="hover:text-[#D4A017] transition-colors" href="#">Download Brochure</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Contact Secretariat</h4>
          <p className="text-sm text-white/60 font-body leading-relaxed">
            Sher-e-Bangla Nagar<br />
            Dhaka 1207, Bangladesh<br />
            secretariat@dsb2026.gov.bd<br />
            +880 2 1234567
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-8 mt-16 pt-8 border-t border-white/5 text-center text-white/40 text-xs">
        © 2026 Development Summit Bangladesh. All rights reserved.
      </div>
    </footer>
  );
}
