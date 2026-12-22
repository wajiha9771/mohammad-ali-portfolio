
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohammad Ali | Senior Full Stack Developer",
  description:
    "Mohammad Ali is a Senior Full Stack Developer specializing in scalable web applications, AI integrations, and modern digital solutions.",
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
  <body className="min-h-screen flex flex-col">
  <main className="relative z-10 flex flex-col flex-1">
    {children}
  </main>
</body>
    </html>
  );
}
