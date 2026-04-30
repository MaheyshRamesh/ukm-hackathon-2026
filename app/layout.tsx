import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UKM Hackathon 2026 — 40-Hour Technology Builder Sprint",
  description:
    "Join 200 builders at UKM for 40 hours of hacking across Agentic AI, Fintech, Sustainable Tech, and Healthtech tracks. August 7–9, 2026.",
  keywords: ["hackathon", "UKM", "Malaysia", "AI", "technology", "programming"],
  openGraph: {
    title: "UKM Hackathon 2026",
    description: "40-Hour Technology Builder Sprint. Build. Ship. Win.",
    url: "https://www.ukmhackathon.com.my",
    siteName: "UKM Hackathon 2026",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-[#202020] text-[#EFEEEA] font-['Fira_Code',monospace] antialiased">
        {children}
      </body>
    </html>
  );
}
