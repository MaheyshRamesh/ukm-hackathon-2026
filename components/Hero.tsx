import Countdown from "./Countdown";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 pt-20 pb-16 circuit-pattern ambient-glow"
      aria-label="Hero section"
    >
      {/* Content above glow */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8">
        {/* Event label */}
        <div className="flex items-center gap-3 text-[#DB6923] font-['Fira_Code',monospace] text-xs sm:text-sm tracking-widest uppercase">
          <span className="opacity-60">&gt;&gt;&gt;</span>
          <span>7 — 9 August 2026 &nbsp;·&nbsp; UKM, Bangi</span>
          <span className="opacity-60">&gt;&gt;&gt;</span>
        </div>

        {/* Main headline */}
        <h1 className="font-['Syne',sans-serif] font-extrabold leading-none tracking-tight">
          <span className="block text-5xl sm:text-7xl md:text-8xl text-[#EFEEEA]">
            BUILD.
          </span>
          <span className="block text-5xl sm:text-7xl md:text-8xl text-[#EFEEEA]">
            SHIP.
          </span>
          <span className="block text-5xl sm:text-7xl md:text-8xl text-[#DB6923]">
            WIN.
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="font-['Fira_Code',monospace] text-sm sm:text-base text-[#EFEEEA]/60 max-w-2xl leading-relaxed">
          <span className="text-[#DB6923]">$</span>{" "}
          40 hours · 200 builders · 4 tracks · Akademi Siber Teknopolis, UKM
        </p>

        {/* Flagship track badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 border border-[#DB6923]/40 bg-[#DB6923]/10 rounded text-sm font-['Fira_Code',monospace]">
          <span className="w-2 h-2 rounded-full bg-[#DB6923] animate-pulse" aria-hidden="true" />
          <span className="text-[#DB6923] font-semibold">Flagship Track:</span>
          <span className="text-[#EFEEEA]/80">Agentic AI & Intelligent Systems</span>
        </div>

        {/* Countdown */}
        <div className="flex flex-col items-center gap-3">
          <p className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/40 tracking-widest uppercase">
            Sprint begins in
          </p>
          <Countdown />
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <a
            href="#register"
            className="px-8 py-4 bg-[#DB6923] hover:bg-[#c45c1e] text-white font-['Syne',sans-serif] font-bold text-base rounded transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#DB6923] focus:ring-offset-2 focus:ring-offset-[#202020]"
            aria-label="Register for UKM Hackathon 2026"
          >
            Register Now &gt;&gt;
          </a>
          <a
            href="#tracks"
            className="px-8 py-4 border border-[#EFEEEA]/20 hover:border-[#DB6923]/60 text-[#EFEEEA]/80 hover:text-[#EFEEEA] font-['Fira_Code',monospace] text-sm rounded transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#EFEEEA]/30 focus:ring-offset-2 focus:ring-offset-[#202020]"
          >
            Explore Tracks
          </a>
        </div>

        {/* Organizer logos / text */}
        <p className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/30 mt-4">
          Organised by PERTAMA · SIG Programming Club · Kelab Technova KPZ · UKM
        </p>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#202020] to-transparent pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
}
