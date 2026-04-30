const tracks = [
  {
    id: "01",
    title: "Agentic AI & Intelligent Systems",
    badge: "FLAGSHIP",
    description:
      "Build AI agents, LLM-powered tools, and autonomous systems that act, plan, and reason. The future of AI is agentic — ship it here first.",
    tags: ["LLM", "AI Agents", "Autonomous Systems", "RAG", "Multi-Agent"],
    featured: true,
  },
  {
    id: "02",
    title: "Fintech & Digital Economy",
    badge: null,
    description:
      "Reimagine payments, lending, digital wallets, and financial inclusion. Build the infrastructure for Malaysia's digital economy.",
    tags: ["Payments", "Blockchain", "Open Banking", "DeFi", "RegTech"],
    featured: false,
  },
  {
    id: "03",
    title: "Sustainable & Smart Environment",
    badge: null,
    description:
      "IoT, robotics, smart cities, and green tech. Engineer the infrastructure for a sustainable future.",
    tags: ["IoT", "Robotics", "Smart Cities", "Green Tech", "Sensors"],
    featured: false,
  },
  {
    id: "04",
    title: "Healthtech & Wellbeing",
    badge: null,
    description:
      "Digital health platforms, wearables, mental wellness tools, and medical innovation. Build tech that actually helps people.",
    tags: ["Digital Health", "Wearables", "Mental Wellness", "MedTech"],
    featured: false,
  },
];

export default function Tracks() {
  return (
    <section
      id="tracks"
      className="py-24 px-4 circuit-pattern"
      aria-labelledby="tracks-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-3 mb-14">
          <p className="section-label">&gt;&gt; Tracks</p>
          <h2
            id="tracks-heading"
            className="font-['Syne',sans-serif] font-bold text-4xl sm:text-5xl text-[#EFEEEA]"
          >
            Four tracks.{" "}
            <span className="text-[#DB6923]">One mission.</span>
          </h2>
          <p className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/50 max-w-xl">
            Pick a track, form a team of up to 4, and build something real in 40 hours.
          </p>
        </div>

        <div className="grid gap-4">
          {/* Featured track — full width */}
          {tracks
            .filter((t) => t.featured)
            .map((track) => (
              <div
                key={track.id}
                className="relative border border-[#DB6923]/60 bg-[#DB6923]/8 rounded-xl p-8 overflow-hidden group hover:border-[#DB6923] transition-all duration-300"
                role="article"
                aria-label={track.title}
              >
                {/* Background circuit glow */}
                <div
                  className="absolute inset-0 opacity-5 pointer-events-none"
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 80% 50%, #DB6923 0%, transparent 60%)",
                  }}
                />
                <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
                  <div className="shrink-0">
                    <span className="font-['Fira_Code',monospace] text-5xl font-bold text-[#DB6923]/20">
                      {track.id}
                    </span>
                  </div>
                  <div className="flex flex-col gap-4 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-2 py-0.5 bg-[#DB6923] text-white font-['Fira_Code',monospace] text-[10px] font-bold tracking-widest rounded">
                        {track.badge}
                      </span>
                      <h3 className="font-['Syne',sans-serif] font-bold text-2xl sm:text-3xl text-[#EFEEEA]">
                        {track.title}
                      </h3>
                    </div>
                    <p className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/60 leading-relaxed max-w-2xl">
                      {track.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {track.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 border border-[#DB6923]/30 text-[#DB6923]/80 font-['Fira_Code',monospace] text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

          {/* Other tracks — 3-col grid */}
          <div className="grid md:grid-cols-3 gap-4">
            {tracks
              .filter((t) => !t.featured)
              .map((track) => (
                <div
                  key={track.id}
                  className="border border-[#EFEEEA]/10 bg-[#EFEEEA]/2 rounded-xl p-6 flex flex-col gap-4 hover:border-[#DB6923]/40 hover:bg-[#DB6923]/4 transition-all duration-300 group"
                  role="article"
                  aria-label={track.title}
                >
                  <span className="font-['Fira_Code',monospace] text-3xl font-bold text-[#EFEEEA]/10 group-hover:text-[#DB6923]/20 transition-colors">
                    {track.id}
                  </span>
                  <h3 className="font-['Syne',sans-serif] font-bold text-lg text-[#EFEEEA] leading-tight">
                    {track.title}
                  </h3>
                  <p className="font-['Fira_Code',monospace] text-xs text-[#EFEEEA]/50 leading-relaxed flex-1">
                    {track.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {track.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 border border-[#EFEEEA]/10 text-[#EFEEEA]/40 font-['Fira_Code',monospace] text-[10px] rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
