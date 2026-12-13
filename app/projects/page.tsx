import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';

const projects = [
  { title: "Neat Billing Protocol", desc: "A decentralized subscription management system on Arbitrum.", tags: ["Solidity", "Foundry", "React"], live: "#", code: "#" },
  { title: "Zk-Bridge", desc: "Zero-knowledge proof based asset bridge for privacy.", tags: ["Circom", "Ethereum"], live: "#", code: "#" },
  { title: "DeFi Yield Aggregator", desc: "Automated yield farming optimizer across top protocols.", tags: ["DeFi", "Chainlink"], live: "#", code: "#" }
];

export default function Projects() {
  return (
    <div className="p-12 max-w-6xl mx-auto w-full">
      <h1 className="text-4xl font-extrabold mb-2">Protocols & Projects</h1>
      <p className="text-gray-400 mb-12">A selection of my recent Web3 engineering work.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <div key={i} className="p-6 rounded-2xl border border-white/10 bg-[#0a0a0c]/60 backdrop-blur-md flex flex-col justify-between h-[220px] hover:border-purple-500/50 transition-colors group">
            <div>
              <h2 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{p.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{p.desc}</p>
            </div>
            <div>
              <div className="flex gap-2 mb-4">
                {p.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300">{tag}</span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={p.live} className="text-sm flex items-center gap-1 text-purple-400 hover:text-purple-300">Live Demo <ArrowUpRight size={14}/></a>
                {/* Swapped to FaGithub */}
                <a href={p.code} className="text-sm flex items-center gap-1 text-gray-400 hover:text-white">Source Code <FaGithub size={14}/></a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}