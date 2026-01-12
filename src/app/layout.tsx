import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const googleSans = localFont({
  src: [
    {
      path: "../assets/fonts/google-sans/Google_Sans/static/GoogleSans_17pt-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/google-sans/Google_Sans/static/GoogleSans_17pt-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/google-sans/Google_Sans/static/GoogleSans_17pt-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-google-sans",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "Portfolio Template",
    template: "%s | Portfolio Template",
  },
  description:
    "Modern portfolio template built with Next.js, Tailwind CSS, Three.js, GSAP, and glassmorphism design.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${googleSans.variable}
          font-sans
          antialiased
          min-h-screen
          overflow-x-hidden
        `}
      >
        {children}
      </body>
    </html>
  );
}
