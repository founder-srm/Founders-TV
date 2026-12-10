import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { ViewTransition } from "react";
import "@/styles/globals.css";
import { cn } from "@/lib/utils";

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Founders TV",
  description: "Founders Club Content.",
};

// Page transitions: a slower, eased crossfade/morph than the browser's 250ms
// default, switched off entirely for people who prefer reduced motion.
const viewTransitionClasses = [
  "[&::view-transition-group(*)]:[animation-duration:450ms]",
  "[&::view-transition-group(*)]:[animation-timing-function:cubic-bezier(0.22,1,0.36,1)]",
  // Title card -> banner morph: crop instead of stretch, anchored bottom-left
  // where the event name sits in both, so the name stays put as it grows.
  "[&::view-transition-old(.title-card-morph)]:h-full",
  "[&::view-transition-new(.title-card-morph)]:h-full",
  "[&::view-transition-old(.title-card-morph)]:object-cover",
  "[&::view-transition-new(.title-card-morph)]:object-cover",
  "[&::view-transition-old(.title-card-morph)]:object-left-bottom",
  "[&::view-transition-new(.title-card-morph)]:object-left-bottom",
  "motion-reduce:[&::view-transition-group(*)]:animate-none",
  "motion-reduce:[&::view-transition-old(*)]:animate-none",
  "motion-reduce:[&::view-transition-new(*)]:animate-none",
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark",
        "h-full",
        "antialiased",
        "scroll-smooth motion-reduce:scroll-auto",
        serif.variable,
        inter.variable,
        "font-sans",
        viewTransitionClasses,
      )}
    >
      <body className="min-h-full flex flex-col">
        {/* Crossfades the page on every navigation. */}
        <ViewTransition>{children}</ViewTransition>
      </body>
    </html>
  );
}
