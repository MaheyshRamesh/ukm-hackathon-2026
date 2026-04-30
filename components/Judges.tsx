const vips = [
  {
    name: "Prof. Dr. Shahrul Azman Mohd Noah",
    role: "Opening Ceremony Speaker",
    org: "Universiti Kebangsaan Malaysia",
    initials: "SA",
  },
  {
    name: "Prof. Ts. Dr. Norinsa Kamil Othman",
    role: "Closing Ceremony Speaker",
    org: "Universiti Kebangsaan Malaysia",
    initials: "NK",
  },
];

export default function Judges() {
  return (
    <section
      id="judges"
      className="py-24 px-4 circuit-pattern"
      aria-labelledby="judges-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-3 mb-14">
          <p className="section-label">&gt;&gt; VIPs & Judges</p>
          <h2
            id="judges-heading"
            className="font-['Syne',sans-serif] font-bold text-4xl sm:text-5xl text-[#EFEEEA]"
          >
            Distinguished{" "}
            <span className="text-[#DB6923]">guests.</span>
          </h2>
          <p className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/50 max-w-xl">
            Industry experts and academic leaders join to open the sprint,
            mentor teams, and judge the final expo.
          </p>
        </div>

        {/* VIP cards */}
        <div className="grid sm:grid-cols-2 gap-6 mb-12 max-w-2xl">
          {vips.map((v) => (
            <div
              key={v.name}
              className="border border-[#DB6923]/30 bg-[#DB6923]/5 rounded-xl p-6 flex flex-col gap-4 hover:border-[#DB6923]/60 transition-colors duration-300"
            >
              {/* Avatar placeholder */}
              <div
                className="w-14 h-14 rounded-full border border-[#DB6923]/40 bg-[#DB6923]/10 flex items-center justify-center font-['Syne',sans-serif] font-bold text-lg text-[#DB6923]"
                aria-hidden="true"
              >
                {v.initials}
              </div>
              <div>
                <div className="font-['Syne',sans-serif] font-semibold text-base text-[#EFEEEA] leading-snug">
                  {v.name}
                </div>
                <div className="font-['Fira_Code',monospace] text-xs text-[#DB6923] mt-1">
                  {v.role}
                </div>
                <div className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/40 mt-0.5">
                  {v.org}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Judge placeholders */}
        <div className="border border-dashed border-[#EFEEEA]/10 rounded-xl p-8 text-center">
          <p className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/30">
            //// Judges &amp; mentors to be announced ////
          </p>
          <p className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/20 mt-2">
            Industry experts from AI, Fintech, and Deep Tech
          </p>
        </div>
      </div>
    </section>
  );
}
