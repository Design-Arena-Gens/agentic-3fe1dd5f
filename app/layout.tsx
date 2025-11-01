import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ExamGuard - Secure Online Testing Platform",
  description: "Advanced online testing solutions with anti-cheating technology, micro-level customization, and real-world edge case handling for universities and colleges.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
