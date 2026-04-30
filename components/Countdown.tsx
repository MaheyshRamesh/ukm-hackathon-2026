"use client";
import { useState, useEffect } from "react";

const TARGET = new Date("2026-08-07T19:15:00+08:00"); // Registration opens Fri 7:15 PM MYT

function getTimeLeft() {
  const diff = TARGET.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function Pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft());

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "DAYS", value: time.days },
    { label: "HRS", value: time.hours },
    { label: "MIN", value: time.minutes },
    { label: "SEC", value: time.seconds },
  ];

  return (
    <div className="flex items-center gap-3 sm:gap-6" role="timer" aria-label="Countdown to hackathon start">
      {units.map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-3 sm:gap-6">
          <div className="text-center">
            <div
              className="font-['Syne',sans-serif] font-bold text-3xl sm:text-5xl text-[#DB6923] tabular-nums leading-none"
              aria-label={`${unit.value} ${unit.label.toLowerCase()}`}
            >
              {Pad(unit.value)}
            </div>
            <div className="font-['Fira_Code',monospace] text-[10px] sm:text-xs text-[#EFEEEA]/40 tracking-widest mt-1">
              {unit.label}
            </div>
          </div>
          {i < units.length - 1 && (
            <span className="font-['Fira_Code',monospace] text-2xl sm:text-4xl text-[#DB6923]/40 leading-none self-start mt-1">
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
