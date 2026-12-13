import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  return (
    <div className="p-12 max-w-4xl mx-auto w-full">
      <h1 className="text-4xl font-extrabold mb-2">Experience</h1>
      <p className="text-gray-400 mb-12">My professional journey in the Web3 ecosystem.</p>

      <div className="relative border-l border-white/10 ml-4 pl-8 flex flex-col gap-12">
        
        <div className="relative">
          <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-purple-500 border-4 border-[#050505]"></div>
          <div className="flex items-center gap-2 text-purple-400 text-sm font-mono mb-2">
            <Calendar size={14} /> 2023 - Present
          </div>
          <h2 className="text-2xl font-bold mb-1">Smart Contracts Engineer</h2>
          <h3 className="text-lg text-gray-300 mb-3 flex items-center gap-2"><Briefcase size={16}/> Tech Corp Web3</h3>
          <p className="text-gray-400 leading-relaxed">Leading the development of DeFi protocols. Audited 10+ smart contracts. Reduced gas costs by 35% using optimized Solidity patterns.</p>
        </div>

        <div className="relative">
          <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-blue-500 border-4 border-[#050505]"></div>
          <div className="flex items-center gap-2 text-blue-400 text-sm font-mono mb-2">
            <Calendar size={14} /> 2021 - 2023
          </div>
          <h2 className="text-2xl font-bold mb-1">Blockchain Developer</h2>
          <h3 className="text-lg text-gray-300 mb-3 flex items-center gap-2"><Briefcase size={16}/> Crypto Startup</h3>
          <p className="text-gray-400 leading-relaxed">Built full-stack dApps using React and Ethers.js. Integrated wallet connections and smart contract interactions.</p>
        </div>

      </div>
    </div>
  );
}