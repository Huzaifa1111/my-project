import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Huzaifa Ali — Full Stack Developer",
  description: "Full Stack / MERN Stack Developer specializing in React, Next.js, Node.js, and modern web technologies. Based in Mardan, Pakistan.",
  keywords: ["Full Stack Developer", "MERN Stack", "React", "Next.js", "Node.js", "Huzaifa Ali"],
  openGraph: {
    title: "Huzaifa Ali — Full Stack Developer",
    description: "Building scalable, beautiful web applications with modern technologies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
