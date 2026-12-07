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

export const metadata = {
  title: "Siddharth Gadapkar | AI & Machine Learning Developer",
  description:
    "Explore Siddharth Gadapkar's portfolio, featuring AI and Machine Learning projects, Python development, Deep Learning, NLP, and Data Analytics.",
  keywords: [
    "Siddharth Gadapkar",
    "AI Developer",
    "Machine Learning Developer",
    "Python Developer",
    "Data Science",
    "Deep Learning",
    "NLP",
  ],
  authors: [{ name: "Siddharth Gadapkar" }],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
