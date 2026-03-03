
import React, { useState } from 'react';
import { Send, Landmark, CreditCard, ShieldCheck, Zap } from 'lucide-react';

interface TransferPanelProps {
  onTransfer: (amount: number, iban: string, bank: string) => void;
  balance: number;
}

const TransferPanel: React.FC<TransferPanelProps> = ({ onTransfer, balance }) => {
  const [amount, setAmount] = useState<string>('');
  const [iban, setIban] = useState<string>('');
  const [bank, setBank] = useState<string>('Wise');
  const [status, setStatus] = useState<string>('');
  const [txHash, setTxHash] = useState<string>('');

  const generateHash = () => {
    return '0x' + Array.from({length: 40}, () => Math.floor(Math.random() * 16).toString(16)).join('');
  };

  const handleTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !iban) return;
    
    setStatus('Bridging Liquidity to ' + bank + '...');
    const hash = generateHash();
    setTxHash(hash);

    setTimeout(() => {
      onTransfer(Number(amount), iban, bank);
      setStatus('Deployed Successfully.');
      setAmount('');
      setIban('');
      setTimeout(() => {
        setStatus('');
        setTxHash('');
      }, 5000);
    }, 2000);
  };

  return (
    <div className="glass p-8 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Send className="w-4 h-4 text-yellow-500" />
          <h3 className="text-[11px] font-black text-white uppercase tracking-[0.3em]">Eurobeyond Bridge</h3>
        </div>
        <span className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest flex items-center gap-1">
          <Zap className="w-2 h-2" />
          Real-Time
        </span>
      </div>

      <form onSubmit={handleTransfer} className="space-y-6">
        <div>
          <label className="block text-[9px] text-gray-500 mb-2 uppercase tracking-[0.2em] font-bold">Select Settlement Node</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setBank('Wise')}
              className={`py-3 px-4 rounded-xl text-[10px] font-black tracking-widest transition-all border uppercase flex items-center justify-center gap-2 ${bank === 'Wise' ? 'bg-white text-black border-white' : 'bg-white/[0.03] text-gray-500 border-white/10 hover:border-white/30'}`}
            >
              <CreditCard className="w-3 h-3" />
              Wise Bridge
            </button>
            <button
              type="button"
              onClick={() => setBank('Caixa Geral')}
              className={`py-3 px-4 rounded-xl text-[10px] font-black tracking-widest transition-all border uppercase flex items-center justify-center gap-2 ${bank === 'Caixa Geral' ? 'bg-white text-black border-white' : 'bg-white/[0.03] text-gray-500 border-white/10 hover:border-white/30'}`}
            >
              <Landmark className="w-3 h-3" />
              CGD Iban
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-[9px] text-gray-500 mb-2 uppercase tracking-widest font-bold">Recipient IBAN / Node ID</label>
            <input
              type="text"
              value={iban}
              onChange={(e) => setIban(e.target.value)}
              placeholder="PT50 0000 0000 ..."
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-500/50 mono text-xs"
            />
          </div>

          <div>
            <label className="block text-[9px] text-gray-500 mb-2 uppercase tracking-widest font-bold">Amount (€B Liquidity)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-white/[0.03] border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-yellow-500/50 mono text-lg font-bold"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!amount || !iban || !!status}
          className="w-full bg-white text-black font-black text-xs py-5 rounded-2xl hover:bg-yellow-500 transition-all disabled:opacity-30 uppercase tracking-[0.2em] shadow-xl"
        >
          Execute Immediate Deployment
        </button>

        {status && (
          <div className="mt-4 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-2">
            <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">{status}</p>
            {txHash && <p className="text-[8px] text-gray-600 mono break-all">TX: {txHash}</p>}
          </div>
        )}
      </form>
    </div>
  );
};

export default TransferPanel;
