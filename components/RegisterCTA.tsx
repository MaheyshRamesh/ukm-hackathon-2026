export default function RegisterCTA() {
  return (
    <section
      id="register"
      className="py-32 px-4 ambient-glow circuit-pattern relative"
      aria-labelledby="register-heading"
    >
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center gap-8">
        <p className="section-label">&gt;&gt; Register</p>

        <h2
          id="register-heading"
          className="font-['Syne',sans-serif] font-extrabold text-5xl sm:text-6xl md:text-7xl text-[#EFEEEA] leading-none"
        >
          READY TO{" "}
          <span className="text-[#DB6923]">BUILD?</span>
        </h2>

        <p className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/50 max-w-lg leading-relaxed">
          200 slots. 40 hours. One chance to build something that matters.
          Registration is free — spots fill fast.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <a
            href="https://forms.gle/placeholder"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-5 bg-[#DB6923] hover:bg-[#c45c1e] text-white font-['Syne',sans-serif] font-bold text-lg rounded transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#DB6923] focus:ring-offset-4 focus:ring-offset-[#202020]"
            aria-label="Register for UKM Hackathon 2026 — opens in new tab"
          >
            Register Now &gt;&gt;&gt;
          </a>
          <a
            href="mailto:a211881@siswa.ukm.edu.my?subject=UKM%20Hackathon%202026%20Sponsorship%20Enquiry"
            className="px-10 py-5 border border-[#EFEEEA]/20 hover:border-[#DB6923]/60 text-[#EFEEEA]/60 hover:text-[#EFEEEA] font-['Fira_Code',monospace] text-sm rounded transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#EFEEEA]/30 focus:ring-offset-4 focus:ring-offset-[#202020]"
          >
            Sponsor Enquiry
          </a>
        </div>

        <p className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/25">
          7–9 August 2026 · Akademi Siber Teknopolis, UKM Bangi
        </p>
      </div>
    </section>
  );
}
