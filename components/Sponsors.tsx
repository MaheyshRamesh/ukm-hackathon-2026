const tiers = [
  {
    name: "Legacy",
    amount: "RM 30,000+",
    slots: 1,
    color: "border-[#DB6923]/60 bg-[#DB6923]/8",
    labelColor: "text-[#DB6923]",
  },
  {
    name: "Elite",
    amount: "RM 20,000",
    slots: 2,
    color: "border-[#EFEEEA]/20 bg-[#EFEEEA]/3",
    labelColor: "text-[#EFEEEA]/70",
  },
  {
    name: "Prestige",
    amount: "RM 15,000",
    slots: 3,
    color: "border-[#EFEEEA]/15 bg-[#EFEEEA]/2",
    labelColor: "text-[#EFEEEA]/60",
  },
  {
    name: "Prime",
    amount: "RM 5,000",
    slots: 4,
    color: "border-[#EFEEEA]/10 bg-transparent",
    labelColor: "text-[#EFEEEA]/50",
  },
];

const benefits = [
  "Logo on certificates, t-shirts & event backdrops",
  "Stage mentions throughout the event",
  "Dedicated judge representative slot",
  "Exclusive challenge track naming rights (Legacy/Elite)",
  "Direct recruitment pipeline access to 200+ top builders",
  "LHDN tax exemption for all sponsorship tiers",
];

export default function Sponsors() {
  return (
    <section
      id="sponsors"
      className="py-24 px-4"
      aria-labelledby="sponsors-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left — current sponsors */}
          <div className="flex flex-col gap-6">
            <p className="section-label">&gt;&gt; Sponsors</p>
            <h2
              id="sponsors-heading"
              className="font-['Syne',sans-serif] font-bold text-4xl sm:text-5xl text-[#EFEEEA] leading-tight"
            >
              Powering the{" "}
              <span className="text-[#DB6923]">next generation</span> of
              builders.
            </h2>
            <p className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/50 leading-relaxed">
              Sponsorship announcements coming soon. We're in active conversations
              with industry leaders in AI, cloud infrastructure, and developer
              tooling.
            </p>

            {/* Sponsor placeholder grid */}
            <div className="grid grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-dashed border-[#EFEEEA]/10 rounded-lg aspect-[3/2] flex items-center justify-center"
                  aria-label="Sponsor slot — coming soon"
                >
                  <span className="font-['Fira_Code',monospace] text-[10px] text-[#EFEEEA]/20 text-center px-2">
                    coming
                    <br />
                    soon
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — sponsorship tiers */}
          <div className="flex flex-col gap-6">
            <h3 className="font-['Syne',sans-serif] font-bold text-2xl text-[#EFEEEA]">
              Sponsorship Tiers
            </h3>

            <div className="flex flex-col gap-3">
              {tiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`border rounded-lg px-5 py-4 flex items-center justify-between ${tier.color} hover:border-[#DB6923]/40 transition-colors duration-300`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-['Syne',sans-serif] font-bold text-lg ${tier.labelColor}`}
                    >
                      {tier.name}
                    </span>
                  </div>
                  <span className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/70">
                    {tier.amount}
                  </span>
                </div>
              ))}
            </div>

            {/* Benefits */}
            <div className="flex flex-col gap-2 pt-2">
              <p className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/40 uppercase tracking-widest mb-1">
                All tiers include:
              </p>
              {benefits.map((b) => (
                <div
                  key={b}
                  className="flex items-start gap-2 font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/50"
                >
                  <span className="text-[#DB6923] shrink-0">/</span>
                  <span>{b}</span>
                </div>
              ))}
            </div>

            <a
              href="mailto:a211881@siswa.ukm.edu.my?subject=UKM%20Hackathon%202026%20Sponsorship%20Enquiry"
              className="mt-2 inline-flex items-center gap-2 px-6 py-3 border border-[#DB6923] text-[#DB6923] hover:bg-[#DB6923] hover:text-white font-['Syne',sans-serif] font-semibold text-sm rounded transition-all duration-200 self-start focus:outline-none focus:ring-2 focus:ring-[#DB6923] focus:ring-offset-2 focus:ring-offset-[#202020]"
            >
              Become a Sponsor &gt;&gt;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
