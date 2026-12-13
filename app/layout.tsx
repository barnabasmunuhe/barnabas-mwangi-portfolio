import type { Metadata } from "next";
import { Inter, Caveat, Fira_Code } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/Sidebar";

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
      <body className={`${inter.variable} ${caveat.variable} ${firaCode.variable} antialiased bg-[#050505] text-white h-[100dvh] w-full flex overflow-hidden`}>
        
        {/* SIDEBAR COMPONENT */}
        <Sidebar />
        
        {/* MAIN CONTENT (Expands to fill the space when sidebar is closed) */}
        <main className="relative z-10 flex-1 flex flex-col h-[100dvh] bg-[#050505] md:bg-[url('/bg-protocol.jpeg')] bg-cover bg-center bg-no-repeat overflow-y-auto overflow-x-hidden">
          
          <div className="absolute inset-0 bg-[#050505]/80 md:bg-gradient-to-r md:from-[#050505] md:via-[#050505]/90 md:to-[#050505]/40 z-0 pointer-events-none"></div>
          
          {/* Added padding-top to account for the fixed hamburger button */}
          <div className="relative z-20 flex flex-col min-h-full w-full pt-20 md:pt-0">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}