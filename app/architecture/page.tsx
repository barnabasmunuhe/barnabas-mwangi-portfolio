import { Network, Database, Shield } from 'lucide-react';

export default function Architecture() {
  return (
    <div className="p-12 max-w-5xl mx-auto w-full">
      <h1 className="text-4xl font-extrabold mb-2">System Architecture</h1>
      <p className="text-gray-400 mb-12">How I design secure, scalable, and gas-efficient protocols.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl border border-white/10 bg-[#0a0a0c]/60 backdrop-blur-md hover:border-purple-500/50 transition-colors">
          <Network className="text-purple-400 mb-4" size={32} />
          <h2 className="text-xl font-bold mb-2">Cross-Chain Messaging</h2>
          <p className="text-gray-400 text-sm leading-relaxed">Designing secure bridge architectures using LayerZero and Chainlink CCIP to enable seamless asset transfers.</p>
        </div>
        <div className="p-6 rounded-2xl border border-white/10 bg-[#0a0a0c]/60 backdrop-blur-md hover:border-purple-500/50 transition-colors">
          <Database className="text-blue-400 mb-4" size={32} />
          <h2 className="text-xl font-bold mb-2">Gas Optimization</h2>
          <p className="text-gray-400 text-sm leading-relaxed">Utilizing assembly (Yul) and strict storage packing to reduce L1/L2 transaction costs by up to 40%.</p>
        </div>
      </div>
    </div>
  );
}