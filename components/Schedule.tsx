const days = [
  {
    day: "FRI",
    date: "07 AUG",
    events: [
      { time: "19:15", label: "Registration & Room Check-In", highlight: false },
      { time: "20:25", label: "Opening Ceremony", highlight: false },
      { time: "20:50", label: "Sponsor Demo Booths", highlight: false },
      { time: "21:25", label: "Sprint Begins", highlight: true },
    ],
  },
  {
    day: "SAT",
    date: "08 AUG",
    events: [
      { time: "09:00", label: "Mentor Rounds — Informal", highlight: false },
      { time: "15:00", label: "Mentor Rounds — Structured", highlight: false },
    ],
  },
  {
    day: "SUN",
    date: "09 AUG",
    events: [
      { time: "12:00", label: "Code Freeze Warning", highlight: false },
      { time: "14:00", label: "Sprint Ends", highlight: true },
      { time: "15:00", label: "Expo-Style Judging", highlight: false },
      { time: "17:30", label: "Closing Ceremony & Prizes", highlight: true },
    ],
  },
];

export default function Schedule() {
  return (
    <section
      id="schedule"
      className="py-24 px-4"
      aria-labelledby="schedule-heading"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col gap-3 mb-14">
          <p className="section-label">&gt;&gt; Schedule</p>
          <h2
            id="schedule-heading"
            className="font-['Syne',sans-serif] font-bold text-4xl sm:text-5xl text-[#EFEEEA]"
          >
            40 hours.{" "}
            <span className="text-[#DB6923]">Mapped out.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {days.map((d) => (
            <div key={d.day} className="flex flex-col gap-4">
              {/* Day header */}
              <div className="flex items-baseline gap-3 pb-4 border-b border-[#DB6923]/20">
                <span className="font-['Syne',sans-serif] font-bold text-3xl text-[#DB6923]">
                  {d.day}
                </span>
                <span className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/40">
                  {d.date}
                </span>
              </div>

              {/* Events */}
              <div className="flex flex-col gap-3 relative">
                {/* Timeline line */}
                <div
                  className="absolute left-[50px] top-0 bottom-0 w-px bg-[#DB6923]/10"
                  aria-hidden="true"
                />
                {d.events.map((ev) => (
                  <div
                    key={ev.time + ev.label}
                    className={`flex items-start gap-4 ${
                      ev.highlight ? "opacity-100" : "opacity-70"
                    }`}
                  >
                    {/* Time */}
                    <div className="w-[50px] shrink-0 font-['Fira_Code',monospace] text-xs text-[#DB6923]/80 pt-0.5 tabular-nums">
                      {ev.time}
                    </div>
                    {/* Dot */}
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        ev.highlight ? "bg-[#DB6923]" : "bg-[#EFEEEA]/20"
                      }`}
                      aria-hidden="true"
                    />
                    {/* Label */}
                    <span
                      className={`font-['Fira_Code',monospace] text-xs leading-relaxed ${
                        ev.highlight
                          ? "text-[#EFEEEA] font-semibold"
                          : "text-[#EFEEEA]/50"
                      }`}
                    >
                      {ev.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Venue */}
        <div className="mt-12 p-6 border border-[#EFEEEA]/10 rounded-xl font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/50">
          <span className="text-[#DB6923] mr-2">&gt;&gt;&gt;</span>
          Venue: Akademi Siber Teknopolis (AST) &amp; Kolej Pendeta Za'ba, UKM, Bangi
        </div>
      </div>
    </section>
  );
}
