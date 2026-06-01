import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Channel Analytics — Track Engagement Metrics",
  description: "Detailed analytics on message volume, member activity, peak hours, and engagement trends across Discord channels with exportable reports."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9360bd1a-11b9-4043-a54a-7f9aaeb9ee9f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
