import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "DefenceX | National Talent Integration",
  description: "Connecting senior professionals with high-impact roles in Bharat's industrial base.",
  icons: {
    icon: '/logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-white text-slate-900 transition-colors duration-300`}>
          <Navigation />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
      </body>
    </html>
  );
}
