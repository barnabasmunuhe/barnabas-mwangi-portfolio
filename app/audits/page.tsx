import { ShieldCheck, AlertTriangle } from 'lucide-react';

export default function Audits() {
  return (
    <div className="p-12 max-w-4xl mx-auto w-full">
      <h1 className="text-4xl font-extrabold mb-2">Audits & Research</h1>
      <p className="text-gray-400 mb-12">Smart contract security findings and academic research.</p>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between p-6 rounded-2xl border border-white/10 bg-[#0a0a0c]/60 backdrop-blur-md hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4">
            <ShieldCheck className="text-green-400" size={24} />
            <div>
              <h3 className="font-bold text-lg">Reentrancy Vulnerability in X-Finance</h3>
              <p className="text-sm text-gray-400">Discovered critical vulnerability in withdraw function. Fixed via Checks-Effects-Interactions.</p>
            </div>
          </div>
          <span className="text-xs font-mono px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full">Resolved</span>
        </div>

        <div className="flex items-center justify-between p-6 rounded-2xl border border-white/10 bg-[#0a0a0c]/60 backdrop-blur-md hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4">
            <AlertTriangle className="text-yellow-400" size={24} />
            <div>
              <h3 className="font-bold text-lg">Oracle Manipulation Research</h3>
              <p className="text-sm text-gray-400">Paper on mitigating flash loan price manipulation in low-liquidity pairs.</p>
            </div>
          </div>
          <span className="text-xs font-mono px-3 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-full">Published</span>
        </div>
      </div>
    </div>
  );
}