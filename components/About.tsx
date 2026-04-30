const stats = [
  { value: "40", unit: "hrs", label: "Non-stop sprint" },
  { value: "200", unit: "+", label: "Builders competing" },
  { value: "4", unit: "", label: "Tech tracks" },
  { value: "RM 2K", unit: "+", label: "Cash prizes" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-4" aria-labelledby="about-heading">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <p className="section-label">&gt;&gt; About</p>
            <h2
              id="about-heading"
              className="font-['Syne',sans-serif] font-bold text-4xl sm:text-5xl text-[#EFEEEA] leading-tight"
            >
              Where builders{" "}
              <span className="text-[#DB6923]">ship real things</span> in 40
              hours.
            </h2>
            <p className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/60 leading-relaxed">
              UKM Hackathon 2026 is a 40-hour non-stop technology sprint at
              Universiti Kebangsaan Malaysia. Compete across four cutting-edge
              tracks, get mentored by industry experts, and build something
              you can actually ship — all over one intense weekend.
            </p>
            <p className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/60 leading-relaxed">
              Hosted by{" "}
              <span className="text-[#EFEEEA]/80">PERTAMA</span>,{" "}
              <span className="text-[#EFEEEA]/80">SIG Programming Club</span>,
              and{" "}
              <span className="text-[#EFEEEA]/80">Kelab Technova KPZ</span> at
              Akademi Siber Teknopolis (AST) and Kolej Pendeta Za'ba.
            </p>
            <div className="flex flex-col gap-2 pt-2">
              {[
                "Fri 7 Aug — Sprint opens 9:25 PM",
                "Sat 8 Aug — Mentor rounds all day",
                "Sun 9 Aug — Code freeze at 2:00 PM · Expo judging at 3:00 PM",
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-3 font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/50"
                >
                  <span className="text-[#DB6923] shrink-0 mt-0.5">/////</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="border border-[#DB6923]/20 bg-[#DB6923]/5 rounded-lg p-6 flex flex-col gap-1 hover:border-[#DB6923]/50 transition-colors duration-300"
              >
                <div className="font-['Syne',sans-serif] font-bold text-4xl text-[#DB6923]">
                  {s.value}
                  <span className="text-2xl text-[#DB6923]/60">{s.unit}</span>
                </div>
                <div className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/50 tracking-wide">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
