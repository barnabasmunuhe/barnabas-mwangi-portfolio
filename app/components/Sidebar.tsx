'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { 
  Home as HomeIcon, Network, Code2, FileSearch, Briefcase, Send, Menu, X 
} from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaYoutube, FaXTwitter, FaInstagram, FaFacebook } from 'react-icons/fa6';

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Automatically open the sidebar on desktop when the page loads
  useEffect(() => {
    if (window.innerWidth >= 768) {
      setIsOpen(true);
    }
  }, []);

  const navItems = [
    { name: 'Overview', path: '/', icon: <HomeIcon size={20} /> },
    { name: 'Architecture', path: '/architecture', icon: <Network size={20} /> },
    { name: 'Protocols & Projects', path: '/projects', icon: <Code2 size={20} /> },
    { name: 'Audits & Research', path: '/audits', icon: <FileSearch size={20} /> },
    { name: 'Experience', path: '/experience', icon: <Briefcase size={20} /> },
  ];

  const handleLinkClick = (path: string) => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      setIsOpen(false);
    } else {
      if (pathname === path) {
        setIsOpen(false);
      }
    }
  };

  return (
    <>
      {/* HAMBURGER / CLOSE BUTTON (Icon reduced from 24 to 20) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-6 left-6 z-[100] p-3 bg-[#18181B]/90 backdrop-blur-md border border-white/10 rounded-xl text-white shadow-lg hover:bg-[#27272A] transition-colors"
        aria-label="Toggle Menu"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* SIDEBAR PANEL */}
      <aside className={`
        h-[100dvh] shrink-0
        flex flex-col justify-between 
        border-r border-white/5 bg-[#0a0a0c]/95 backdrop-blur-xl 
        py-8 px-6 shadow-2xl shadow-black
        transition-all duration-300 ease-in-out
        overflow-y-auto overflow-x-hidden
        w-[280px]
        ${isOpen ? 'ml-0' : '-ml-[280px]'}
      `}>
        <div className="flex flex-col items-center mt-16 w-full">
          
          {/* Profile Picture */}
          <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full p-[2px] bg-gradient-to-tr from-purple-600 via-blue-500 to-purple-400 mb-4 shrink-0">
            <div className="w-full h-full rounded-full overflow-hidden bg-black">
              <Image src="/profile.jpg" alt="Barnabas Mwangi" width={150} height={150} className="w-full h-full object-cover" />
            </div>
          </div>
          
          <h2 className="text-lg md:text-xl font-bold tracking-tight mb-4 text-white shrink-0">Barnabas Mwangi</h2>
          
          {/* Socials */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8 text-gray-400 shrink-0">
            <a href="https://x.com/BarneyChainDev" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-colors"><FaXTwitter size={16} /></a>
            <a href="https://github.com/barnabasmunuhe" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-colors"><FaGithub size={16} /></a>
            <a href="https://www.linkedin.com/in/barnabasmunuhe03/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-colors"><FaLinkedinIn size={16} /></a>
            <a href="https://youtube.com/@princebarney03?si=WptChOk3exhzUNQw" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-colors"><FaYoutube size={16} /></a>
            <a href="https://facebook.com/princebarnabie/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-blue-600/20 hover:text-blue-500 transition-colors"><FaFacebook size={16} /></a>
            <a href="https://www.instagram.com/princebarnprime/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-colors"><FaInstagram size={16} /></a>
          </div>

          {/* Navigation Links */}
          <nav className="w-full flex flex-col gap-1.5 md:gap-2 shrink-0">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link 
                  key={item.name}
                  href={item.path} 
                  onClick={() => handleLinkClick(item.path)}
                  className={`flex items-center gap-3 w-full px-3 py-2.5 md:px-4 md:py-3 rounded-xl transition-all text-sm md:text-base ${
                    isActive 
                      ? 'bg-gradient-to-r from-purple-900/40 to-transparent border border-purple-500/20 text-purple-300' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
                  }`}
                >
                  {item.icon} {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* LET'S CONNECT BUTTON (Changed mt-6 to mt-12 to push it down) */}
        <Link 
          href="/connect" 
          onClick={() => setIsOpen(false)} 
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:opacity-90 transition-opacity mt-12 shrink-0 text-sm md:text-base"
        >
          Let's Connect <Send size={16} className="md:w-[18px] md:h-[18px]" />
        </Link>
      </aside>
    </>
  );
}