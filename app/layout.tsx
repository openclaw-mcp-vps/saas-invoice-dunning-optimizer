import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dunning Optimizer — Recover Failed Payments Faster",
  description: "A/B test dunning email sequences to maximize failed payment recovery and minimize churn for your SaaS."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fde5b406-8a95-4e88-88e3-75a6d2a6962d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
