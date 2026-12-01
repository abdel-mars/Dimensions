import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dimension Explorer",
  description: "Explore dimensions from 0D to 4D through interactive experiments.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
