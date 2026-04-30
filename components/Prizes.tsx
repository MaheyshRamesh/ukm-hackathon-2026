const prizes = [
  {
    place: "1st",
    label: "Grand Champion",
    cash: "RM 1,000",
    extras: ["Trophy & Plaque", "Certificate of Excellence", "Sponsor Recognition"],
    featured: true,
  },
  {
    place: "2nd",
    label: "Runner-Up",
    cash: "RM 600",
    extras: ["Trophy & Plaque", "Certificate of Excellence"],
    featured: false,
  },
  {
    place: "3rd",
    label: "Second Runner-Up",
    cash: "RM 300",
    extras: ["Trophy & Plaque", "Certificate of Excellence"],
    featured: false,
  },
];

export default function Prizes() {
  return (
    <section
      id="prizes"
      className="py-24 px-4 circuit-pattern"
      aria-labelledby="prizes-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-3 mb-14">
          <p className="section-label">&gt;&gt; Prizes</p>
          <h2
            id="prizes-heading"
            className="font-['Syne',sans-serif] font-bold text-4xl sm:text-5xl text-[#EFEEEA]"
          >
            Build something great.{" "}
            <span className="text-[#DB6923]">Win recognition.</span>
          </h2>
          <p className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/50 max-w-xl">
            Cash prizes, certificates, and plaques — plus the credibility of
            winning at a university-level national hackathon.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-end">
          {/* 2nd place — slightly lower */}
          <div className="order-1 md:order-1 md:mb-0 border border-[#EFEEEA]/15 bg-[#EFEEEA]/3 rounded-xl p-8 flex flex-col gap-6 hover:border-[#EFEEEA]/30 transition-colors duration-300">
            <div className="font-['Syne',sans-serif] font-bold text-5xl text-[#EFEEEA]/20">
              {prizes[1].place}
            </div>
            <div>
              <div className="font-['Syne',sans-serif] font-bold text-2xl text-[#EFEEEA]">
                {prizes[1].label}
              </div>
              <div className="font-['Syne',sans-serif] font-bold text-3xl text-[#DB6923] mt-1">
                {prizes[1].cash}
              </div>
            </div>
            <ul className="flex flex-col gap-2">
              {prizes[1].extras.map((e) => (
                <li
                  key={e}
                  className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/50 flex items-center gap-2"
                >
                  <span className="text-[#DB6923]/60">&gt;</span>
                  {e}
                </li>
              ))}
            </ul>
          </div>

          {/* 1st place — tallest */}
          <div className="order-first md:order-2 border border-[#DB6923]/60 bg-[#DB6923]/8 rounded-xl p-8 flex flex-col gap-6 relative overflow-hidden hover:border-[#DB6923] transition-colors duration-300">
            <div
              className="absolute inset-0 pointer-events-none opacity-10"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, #DB6923 0%, transparent 70%)",
              }}
            />
            <div className="relative z-10 flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <span className="font-['Syne',sans-serif] font-bold text-5xl text-[#DB6923]/30">
                  {prizes[0].place}
                </span>
                <span className="px-2 py-0.5 bg-[#DB6923] text-white font-['Fira_Code',monospace] text-[10px] font-bold tracking-widest rounded">
                  CHAMPION
                </span>
              </div>
              <div>
                <div className="font-['Syne',sans-serif] font-bold text-2xl text-[#EFEEEA]">
                  {prizes[0].label}
                </div>
                <div className="font-['Syne',sans-serif] font-bold text-4xl text-[#DB6923] mt-1">
                  {prizes[0].cash}
                </div>
              </div>
              <ul className="flex flex-col gap-2">
                {prizes[0].extras.map((e) => (
                  <li
                    key={e}
                    className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/70 flex items-center gap-2"
                  >
                    <span className="text-[#DB6923]">&gt;</span>
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 3rd place */}
          <div className="order-2 md:order-3 md:mb-0 border border-[#EFEEEA]/10 bg-[#EFEEEA]/2 rounded-xl p-8 flex flex-col gap-6 hover:border-[#EFEEEA]/25 transition-colors duration-300">
            <div className="font-['Syne',sans-serif] font-bold text-5xl text-[#EFEEEA]/15">
              {prizes[2].place}
            </div>
            <div>
              <div className="font-['Syne',sans-serif] font-bold text-2xl text-[#EFEEEA]">
                {prizes[2].label}
              </div>
              <div className="font-['Syne',sans-serif] font-bold text-3xl text-[#DB6923] mt-1">
                {prizes[2].cash}
              </div>
            </div>
            <ul className="flex flex-col gap-2">
              {prizes[2].extras.map((e) => (
                <li
                  key={e}
                  className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/40 flex items-center gap-2"
                >
                  <span className="text-[#DB6923]/50">&gt;</span>
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Additional track prizes note */}
        <p className="mt-8 text-center font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/30">
          //// Additional track-specific prizes and sponsor challenges announced closer to the event ////
        </p>
      </div>
    </section>
  );
}
