import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: "Abdul Hannan | AI Automation Engineer",
  description:
    "AI Automation Engineer in Karachi building n8n workflows, AI chatbots and agents, and API integrations. 150+ AI-assisted articles automated across 12 WordPress sites.",
  keywords: ["AI Automation Engineer", "n8n", "AI agents", "LangChain", "RAG", "FastAPI", "Karachi"],
  authors: [{ name: "Abdul Hannan" }],
  openGraph: {
    title: "Abdul Hannan | AI Automation Engineer",
    description: "n8n workflows, AI chatbots and agents, and API integrations.",
    type: "website",
    images: [{ url: "/images/profile.png", width: 900, height: 1100, alt: "Abdul Hannan" }],
  },
  twitter: { card: "summary_large_image", title: "Abdul Hannan | AI Automation Engineer" },
};

export const viewport: Viewport = { themeColor: "#04070f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
