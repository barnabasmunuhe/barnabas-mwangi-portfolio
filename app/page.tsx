'use client';

import { useState, useRef, useEffect } from 'react';
import { 
  Code2, VolumeX, Volume2, Trophy, ShieldCheck, Terminal
} from 'lucide-react';
import { SiSolidity, SiChainlink } from 'react-icons/si';
import { MdOutlineToken } from 'react-icons/md'; 

const roles = [
  "Blockchain Engineer", 
  "DeFi Engineer", 
  "Smart Contracts Engineer", 
  "Security Researcher"
];

export default function Home() {
  const [isSoundOn, setIsSoundOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  const toggleSound = () => {
    if (!audioRef.current) return;
    if (isSoundOn) { 
      audioRef.current.pause(); 
    } else { 
      audioRef.current.play().catch((e) => console.log(e)); 
    }
    setIsSoundOn(!isSoundOn);
  };

  useEffect(() => {
    const handleTyping = () => {
      const i = loopNum % roles.length;
      const fullText = roles[i];
      setText(isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1));
      setTypingSpeed(isDeleting ? 40 : 100);
      if (!isDeleting && text === fullText) { 
        setTimeout(() => setIsDeleting(true), 2000); 
      } else if (isDeleting && text === '') { 
        setIsDeleting(false); 
        setLoopNum(loopNum + 1); 
      }
    };
    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <>
      <audio ref={audioRef} src="/ratata.mp3" loop />
      
      {/* FUN SOUND TOGGLE */}
      <div className="relative z-20 flex justify-end p-6">
        <button 
          onClick={toggleSound} 
          title="Switch it on to calm your nerves as you look into my work. It's optional..."
          className={`group flex items-center gap-3 px-5 py-2.5 rounded-full border transition-all duration-300 shadow-lg ${
            isSoundOn 
              ? 'border-purple-500/50 bg-purple-500/10 shadow-[0_0_20px_rgba(139,92,246,0.3)]' 
              : 'border-white/10 bg-[#0a0a0c]/80 hover:bg-white/10 hover:border-purple-500/30'
          }`}
        >
          <div className="flex items-end gap-1 h-4">
            <div className={`w-1 bg-purple-500 rounded-full transition-all duration-300 ${isSoundOn ? 'animate-[equalize_0.8s_infinite_ease-in-out]' : 'h-1.5 opacity-50'}`} />
            <div className={`w-1 bg-purple-500 rounded-full transition-all duration-300 ${isSoundOn ? 'animate-[equalize_1s_infinite_ease-in-out]' : 'h-3 opacity-50'}`} style={{ animationDelay: '0.2s' }} />
            <div className={`w-1 bg-purple-500 rounded-full transition-all duration-300 ${isSoundOn ? 'animate-[equalize_0.6s_infinite_ease-in-out]' : 'h-2 opacity-50'}`} style={{ animationDelay: '0.4s' }} />
          </div>
          <span className={`text-sm font-bold tracking-wide transition-colors ${isSoundOn ? 'text-purple-300' : 'text-gray-300 group-hover:text-white'}`}>
            {isSoundOn ? 'Vibing 🎶' : 'Inject Vibe 🎧'}
          </span>
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center px-16 pb-12 max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 mb-8 w-fit backdrop-blur-sm">
          <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
          <span className="text-sm text-purple-300">Smart Contracts · DeFi · Web3</span>
        </div>

        <h1 className="text-6xl font-extrabold tracking-tight mb-4">
          Barnabas <span className="text-white">Mwangi</span>
        </h1>
        
        <h3 className="text-3xl font-bold mb-6 flex items-center h-[40px]">
          I'm <span className="text-purple-500 ml-2 min-w-[20px]">{text}</span>
          <span className="ml-1 text-purple-500 animate-pulse font-light">|</span>
        </h3>

        <p className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed">
          Building secure, scalable and decentralized systems for a better Web3 future.
        </p>

        <div className="flex flex-wrap gap-4 mb-14">
          <span className="px-5 py-2 rounded-full border border-white/10 bg-[#0a0a0c]/60 backdrop-blur-sm text-sm text-gray-300 flex items-center gap-2"><SiSolidity className="text-gray-400" /> Solidity</span>
          <span className="px-5 py-2 rounded-full border border-white/10 bg-[#0a0a0c]/60 backdrop-blur-sm text-sm text-gray-300 flex items-center gap-2"><Terminal size={16} className="text-gray-400" /> Foundry</span>
          <span className="px-5 py-2 rounded-full border border-white/10 bg-[#0a0a0c]/60 backdrop-blur-sm text-sm text-gray-300 flex items-center gap-2"><SiChainlink className="text-blue-400" /> Chainlink</span>
          <span className="px-5 py-2 rounded-full border border-white/10 bg-[#0a0a0c]/60 backdrop-blur-sm text-sm text-gray-300 flex items-center gap-2"><MdOutlineToken className="text-purple-400" /> DeFi</span>
        </div>

        {/* UPDATED STATS ROW WITH COLORED BOXES */}
        <div className="flex gap-10 w-max mt-2">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl border border-purple-500/30 bg-purple-500/10 flex items-center justify-center text-purple-400">
              <Code2 size={24} />
            </div>
            <div>
              <span className="text-3xl font-bold text-white block leading-none mb-1">5+</span>
              <p className="text-sm text-gray-400 font-medium">Projects</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl border border-yellow-500/30 bg-yellow-500/10 flex items-center justify-center text-yellow-400">
              <Trophy size={24} />
            </div>
            <div>
              <span className="text-3xl font-bold text-white block leading-none mb-1">3+</span>
              <p className="text-sm text-gray-400 font-medium">Years Experience</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl border border-purple-500/30 bg-purple-500/10 flex items-center justify-center text-purple-400">
              <ShieldCheck size={24} />
            </div>
            <div>
              <span className="text-3xl font-bold text-white block leading-none mb-1">100%</span>
              <p className="text-sm text-gray-400 font-medium">Commitment</p>
            </div>
          </div>
        </div>
        
      </div>
    </>
  );
}