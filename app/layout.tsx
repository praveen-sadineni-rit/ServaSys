import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Serva Systems INC | IT Staffing & Software Development",
  description:
    "Serva Systems INC is an IT staffing and software development company in Rock Hill, SC. Vetted engineers, contract-to-hire and direct placements, and custom software built end to end.",
  keywords:
    "IT staffing, staff augmentation, contract-to-hire, direct hire, software development, cloud and DevOps, QA automation, Rock Hill SC",
  authors: [{ name: "Serva Systems INC" }],
  openGraph: {
    title: "Serva Systems INC | IT Staffing & Software Development",
    description: "Talent that ships. Software that lasts.",
    url: "https://servasys.com",
    siteName: "Serva Systems INC",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
