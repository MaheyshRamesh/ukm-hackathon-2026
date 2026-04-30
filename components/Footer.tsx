export default function Footer() {
  return (
    <footer className="border-t border-[#EFEEEA]/8 py-12 px-4" role="contentinfo">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        {/* Brand */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[#DB6923] font-['Syne',sans-serif] font-bold text-lg tracking-wider">
              UKM
            </span>
            <span className="text-[#EFEEEA]/40 font-['Fira_Code',monospace] text-sm">
              /hackathon/2026
            </span>
          </div>
          <p className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/30 max-w-xs leading-relaxed">
            40-Hour Technology Builder Sprint
            <br />
            7–9 August 2026 · UKM, Bangi
          </p>
        </div>

        {/* Organizers */}
        <div className="flex flex-col gap-2">
          <p className="font-['Fira_Code',monospace] text-[10px] text-[#EFEEEA]/25 uppercase tracking-widest mb-1">
            Organised by
          </p>
          {[
            "PERTAMA",
            "SIG Programming Club",
            "Kelab Technova KPZ",
            "Universiti Kebangsaan Malaysia",
          ].map((org) => (
            <p
              key={org}
              className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/40"
            >
              {org}
            </p>
          ))}
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-2">
          <p className="font-['Fira_Code',monospace] text-[10px] text-[#EFEEEA]/25 uppercase tracking-widest mb-1">
            Contact
          </p>
          <p className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/50">
            Maheysh A/L Ramesh
          </p>
          <p className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/35">
            Ketua Program · PERTAMA, FTSM
          </p>
          <a
            href="tel:+60124197470"
            className="font-['Fira_Code',monospace] text-xs text-[#DB6923]/70 hover:text-[#DB6923] transition-colors"
          >
            +601 2419 7470
          </a>
          <a
            href="mailto:a211881@siswa.ukm.edu.my"
            className="font-['Fira_Code',monospace] text-xs text-[#DB6923]/70 hover:text-[#DB6923] transition-colors"
          >
            a211881@siswa.ukm.edu.my
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-[#EFEEEA]/5 flex items-center justify-between">
        <p className="font-['Fira_Code',monospace] text-[10px] text-[#EFEEEA]/20">
          © 2026 UKM Hackathon. All rights reserved.
        </p>
        <p className="font-['Fira_Code',monospace] text-[10px] text-[#EFEEEA]/15">
          ///// www.ukmhackathon.com.my /////
        </p>
      </div>
    </footer>
  );
}
