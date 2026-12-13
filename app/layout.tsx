import type { Metadata } from "next";
import { Inter, Caveat, Fira_Code } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar"; // We will create this next

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });
const firaCode = Fira_Code({ subsets: ["latin"], variable: "--font-fira-code" });

export const metadata: Metadata = {
  title: "Barnabas Mwangi | Smart Contracts Engineer",
  description: "Building secure, scalable and decentralized systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${caveat.variable} ${firaCode.variable} antialiased bg-[#050505] text-white overflow-hidden h-screen flex`}>
        <Sidebar />
        {/* Main Content Area - children will render here */}
        <main className="relative z-10 flex-1 flex flex-col h-full bg-[url('/bg-protocol.jpeg')] bg-cover bg-center bg-no-repeat overflow-y-auto">
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/90 to-[#050505]/40 z-0 pointer-events-none"></div>
          <div className="relative z-20 flex flex-col min-h-full">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}