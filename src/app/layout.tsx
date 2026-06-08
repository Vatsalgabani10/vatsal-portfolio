import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vatsal Gabani — Software Engineer",
  description:
    "Backend-focused Software Engineer with 3+ years building scalable APIs, microservices, AI-enabled workflows, and cloud-ready systems. Based in San Jose, CA.",
  keywords: [
    "Vatsal Gabani",
    "Software Engineer",
    "Backend Engineer",
    "Python Developer",
    "FastAPI",
    "Django",
    "AI Backend",
    "Microservices",
    "San Jose",
  ],
  authors: [{ name: "Vatsal Gabani" }],
  openGraph: {
    title: "Vatsal Gabani — Software Engineer",
    description:
      "Building scalable backend systems, AI-enabled workflows, and cloud-ready applications.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vatsal Gabani — Software Engineer",
    description: "Backend Engineer · AI Systems · Distributed Architecture",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
