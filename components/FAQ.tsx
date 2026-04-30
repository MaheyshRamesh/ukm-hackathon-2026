"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Who can participate?",
    a: "UKM Hackathon 2026 is open to all university students in Malaysia. Form a team of 2–4 members and register before slots fill up.",
  },
  {
    q: "How much does it cost to join?",
    a: "Participation is free. We provide workspace, internet, meals throughout the 40 hours, and accommodation at Kolej Pendeta Za'ba.",
  },
  {
    q: "Do I need to know a specific programming language?",
    a: "No. Build with whatever stack you're most effective with. What matters is what you ship.",
  },
  {
    q: "Can I form a team on the day?",
    a: "Yes — we'll have a team formation session during registration on Friday evening. Solo participants are welcome to join.",
  },
  {
    q: "What should I bring?",
    a: "Your laptop, charger, and any hardware you want to hack with. Food, drinks, and accommodation are covered.",
  },
  {
    q: "How does judging work?",
    a: "Sunday 3:00 PM — expo-style judging. Your team presents at a booth to a panel of judges. Judged on innovation, technical execution, and real-world impact.",
  },
  {
    q: "Are there sponsor challenges?",
    a: "Yes — sponsor-specific challenge tracks will be announced closer to the event, with additional prizes.",
  },
  {
    q: "How do I contact the organizers?",
    a: "Reach Maheysh A/L Ramesh (Ketua Program) at +60124197470 or a211881@siswa.ukm.edu.my for any questions.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-4" aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col gap-3 mb-14">
          <p className="section-label">&gt;&gt; FAQ</p>
          <h2
            id="faq-heading"
            className="font-['Syne',sans-serif] font-bold text-4xl sm:text-5xl text-[#EFEEEA]"
          >
            Questions?{" "}
            <span className="text-[#DB6923]">Answered.</span>
          </h2>
        </div>

        <div className="flex flex-col divide-y divide-[#EFEEEA]/8">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                className="w-full flex items-start justify-between gap-4 py-5 text-left group focus:outline-none focus-visible:text-[#DB6923]"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-answer-${i}`}
              >
                <span
                  className={`font-['Fira_Code',monospace] text-sm leading-relaxed transition-colors duration-200 ${
                    open === i
                      ? "text-[#DB6923]"
                      : "text-[#EFEEEA]/80 group-hover:text-[#EFEEEA]"
                  }`}
                >
                  {faq.q}
                </span>
                <span
                  className={`font-['Fira_Code',monospace] text-sm text-[#DB6923] shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-0" : ""
                  }`}
                  aria-hidden="true"
                >
                  {open === i ? "[−]" : "[+]"}
                </span>
              </button>
              <div
                id={`faq-answer-${i}`}
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? "max-h-48 pb-5" : "max-h-0"
                }`}
                role="region"
              >
                <p className="font-['Fira_Code',monospace] text-sm text-[#EFEEEA]/50 leading-relaxed pl-0">
                  <span className="text-[#DB6923] mr-2">&gt;</span>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
