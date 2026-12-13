'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home as HomeIcon, Network, Code2, FileSearch, Briefcase, Send 
} from 'lucide-react';
import { FaGithub, FaLinkedinIn, FaYoutube, FaXTwitter, FaInstagram } from 'react-icons/fa6';

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Overview', path: '/', icon: <HomeIcon size={20} /> },
    { name: 'Architecture', path: '/architecture', icon: <Network size={20} /> },
    { name: 'Protocols & Projects', path: '/projects', icon: <Code2 size={20} /> },
    { name: 'Audits & Research', path: '/audits', icon: <FileSearch size={20} /> },
    { name: 'Experience', path: '/experience', icon: <Briefcase size={20} /> },
  ];

  return (
    <aside className="relative z-30 w-[280px] h-full flex flex-col justify-between border-r border-white/5 bg-[#0a0a0c]/90 backdrop-blur-xl py-8 px-6 shadow-2xl shadow-black shrink-0">
      <div className="flex flex-col items-center">
        
        {/* Profile Picture */}
        <div className="relative w-32 h-32 rounded-full p-[2px] bg-gradient-to-tr from-purple-600 via-blue-500 to-purple-400 mb-4">
          <div className="w-full h-full rounded-full overflow-hidden bg-black">
            <Image src="/profile.jpg" alt="Barnabas Mwangi" width={150} height={150} className="w-full h-full object-cover" />
          </div>
        </div>
        
        <h2 className="text-xl font-bold tracking-tight mb-4">Barnabas Mwangi</h2>
        
        {/* Socials - Updated with your links */}
        <div className="flex gap-3 mb-10 text-gray-400">
          <a href="https://x.com/BarneyChainDev" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-colors"><FaXTwitter size={16} /></a>
          <a href="https://github.com/barnabasmunuhe" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-colors"><FaGithub size={16} /></a>
          <a href="https://www.linkedin.com/in/barnabasmunuhe03/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-colors"><FaLinkedinIn size={16} /></a>
          <a href="https://youtube.com/@princebarney03?si=WptChOk3exhzUNQw" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-colors"><FaYoutube size={16} /></a>
          <a href="https://www.instagram.com/princebarnprime/" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-purple-500/20 hover:text-purple-400 transition-colors"><FaInstagram size={16} /></a>
        </div>

        {/* Dynamic Navigation Links */}
        <nav className="w-full flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.name}
                href={item.path} 
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all ${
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

      <Link href="/connect" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:opacity-90 transition-opacity">
        Let's Connect <Send size={18} />
      </Link>
    </aside>
  );
}