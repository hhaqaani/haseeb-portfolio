import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Haseeb | Technology Consultant & System Architect",
  description: "Technology Consultant specializing in IT infrastructure, cybersecurity, and digital systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Share+Tech+Mono&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="noise scan-line">{children}</body>
    </html>
  );
}
