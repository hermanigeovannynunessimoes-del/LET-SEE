
import React, { useState, useEffect, useRef } from 'react';
import { ViewState, StockData, UserAccount } from './types';
import MarketChart from './components/MarketChart';
import TransferPanel from './components/TransferPanel';
import { getMarketInsights } from './services/geminiService';
import { 
  TrendingUp, 
  ArrowUpRight, 
  Wallet, 
  Globe, 
  Zap, 
  LogOut, 
  ShieldCheck,
  History,
  LayoutDashboard,
  Cpu
} from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.LOGIN);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Market State
  const [stockHistory, setStockHistory] = useState<StockData[]>([]);
  const [currentPrice, setCurrentPrice] = useState(12850.75);
  const [insights, setInsights] = useState("Securing Ouro Branco Decentralised Nodes...");
  
  // Account State (Quatri Trillionario Scale)
  const [account, setAccount] = useState<UserAccount>({
    balance: 4200000000000, // 4.2 Trillion €B
    equity: 5960000000000,  // 5.96 Trillion €B (Valuation)
    liquidity: 1500000000000,
    ouroBrancoUnits: 464000,
    founderShare: 10 // Hermani Simoes 10%
  });

  const lastAIUpdateRef = useRef<number>(Date.now());

  // Clock & Market Engine (Strict 1 Second)
  useEffect(() => {
    if (view === ViewState.LOGIN) return;

    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      // High Volatility Growth Simulation
      const baseVolatility = (Math.random() - 0.42) * 85; 
      const newPrice = Math.max(1000, currentPrice + baseVolatility);
      setCurrentPrice(newPrice);
      
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
      
      setStockHistory(prev => {
        const newData = [...prev, { 
          time: timeStr, 
          price: newPrice,
          volatility: Math.abs(baseVolatility / currentPrice) * 100 
        }];
        return newData.slice(-60); // 1 minute of second-by-second data
      });

      // Update Equity based on Ouro Branco units * Price
      setAccount(prev => ({
        ...prev,
        equity: prev.ouroBrancoUnits * newPrice
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [view, currentPrice]);

  // AI Insights Trigger (Every 20 seconds)
  useEffect(() => {
    if (view === ViewState.LOGIN || stockHistory.length < 5) return;
    
    const triggerAI = async () => {
      const comment = await getMarketInsights(currentPrice, stockHistory);
      setInsights(comment);
    };

    if (Date.now() - lastAIUpdateRef.current > 20000) {
      triggerAI();
      lastAIUpdateRef.current = Date.now();
    }
  }, [view, currentPrice, stockHistory]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === 'acredita') {
      setView(ViewState.DASHBOARD);
    } else {
      setError('ACCESS DENIED. ACREDITA.');
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleTransfer = (amount: number, iban: string, bank: string) => {
    setAccount(prev => ({
      ...prev,
      balance: prev.balance - amount,
      liquidity: prev.liquidity + amount
    }));
  };

  const formatEuroBeyond = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      notation: 'compact',
      maximumFractionDigits: 3
    }).format(val).replace('$', '€B ');
  };

  if (view === ViewState.LOGIN) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-[120px]"></div>
        
        <div className="w-full max-w-md space-y-8 glass p-10 rounded-[2.5rem] border border-white/10 z-10 shadow-2xl">
          <div className="text-center">
            <h1 className="text-5xl font-black tracking-[ -0.05em] text-white uppercase italic leading-none">LET SEE</h1>
            <div className="mt-2 flex items-center justify-center gap-2">
              <span className="h-[1px] w-8 bg-yellow-500/50"></span>
              <p className="text-yellow-500/80 text-[10px] font-bold uppercase tracking-[0.3em]">Ouro Branco Trade</p>
              <span className="h-[1px] w-8 bg-yellow-500/50"></span>
            </div>
          </div>
          
          <form onSubmit={handleLogin} className="mt-10 space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] text-gray-500 uppercase tracking-widest ml-4 font-bold">Access Terminal Key</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl py-5 px-6 text-white focus:outline-none focus:border-yellow-500/50 placeholder-gray-700 transition-all mono text-center text-xl tracking-[0.5em]"
                placeholder="••••••••"
                autoFocus
              />
            </div>
            {error && <p className="text-red-500 text-[10px] text-center font-black uppercase tracking-[0.2em] animate-pulse">{error}</p>}
            <button
              type="submit"
              className="w-full py-5 bg-white text-black rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-yellow-500 transition-all active:scale-95 shadow-xl shadow-white/5"
            >
              Verify & Enter
            </button>
          </form>
          
          <div className="pt-6 text-center opacity-40 hover:opacity-100 transition-opacity">
            <p className="text-[9px] text-gray-400 uppercase tracking-[0.2em] font-medium">
              Quatri Trillionario Decentralised Protocol<br/>
              Founder: <span className="text-white font-bold">Hermani Simoes (10%)</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20 no-scrollbar relative">
      {/* Global Status Bar */}
      <div className="bg-yellow-500 text-black py-1 px-4 text-center">
        <p className="text-[9px] font-black uppercase tracking-[0.3em]">
          Live Network Status: Operational // Current Year: {currentTime.getFullYear()} // Day-by-Day Rapid Growth: Active
        </p>
      </div>

      <header className="sticky top-0 z-50 glass border-b border-white/5 px-8 py-5 flex justify-between items-center shadow-xl">
        <div className="flex items-center gap-6">
          <h2 className="text-2xl font-black uppercase italic tracking-tighter">Let See</h2>
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Market Seconds Time</span>
            <span className="text-sm font-bold text-yellow-500 mono">
              {currentTime.toLocaleTimeString('en-GB', { hour12: false })}.{currentTime.getMilliseconds().toString().slice(0, 1)}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="text-right hidden sm:block">
            <p className="text-[9px] text-gray-500 uppercase tracking-[0.2em] font-bold">Total Equity Portfolio</p>
            <p className="text-lg font-black text-white mono leading-none">{formatEuroBeyond(account.equity)}</p>
          </div>
            <button 
              onClick={() => setView(ViewState.LOGIN)}
              className="group flex items-center gap-2 bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 px-4 py-2 rounded-xl transition-all"
            >
              <LogOut className="w-3 h-3 text-gray-500 group-hover:text-red-500 transition-colors" />
              <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-red-500">Log out</span>
            </button>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-8 mt-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Chart Section */}
          <div className="lg:col-span-8 space-y-8">
            <div className="glass rounded-[2.5rem] p-10 border border-white/5 relative overflow-hidden gold-glow">
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 blur-[100px] -z-10"></div>
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
                <div>
                  <h3 className="text-[11px] text-gray-500 uppercase tracking-[0.4em] font-black mb-2">Ouro Branco Trade / Second Quotes</h3>
                  <div className="flex items-baseline gap-3">
                    <h2 className="text-6xl font-black text-white mono tracking-tighter">
                      {currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </h2>
                    <span className="text-2xl font-bold text-yellow-500">OB</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full mb-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-gold"></div>
                    <span className="text-[11px] font-black text-emerald-400 uppercase tracking-widest">+2.48% (1m)</span>
                  </div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Growth: Rapid High-Volatility</p>
                </div>
              </div>
              
              <MarketChart data={stockHistory} />
              
              <div className="mt-10 pt-8 border-t border-white/5">
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 flex items-center justify-center text-xl shadow-inner border border-yellow-500/20">
                    <Cpu className="w-6 h-6 text-yellow-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-yellow-500/60 uppercase font-black tracking-[0.2em] mb-1">Gemini Quant Commentary</p>
                    <p className="text-base text-gray-200 font-medium italic leading-relaxed">"{insights}"</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Historical Snapshot */}
            <div className="glass rounded-[2.5rem] border border-white/5 overflow-hidden">
              <div className="px-8 py-6 border-b border-white/5 bg-white/[0.02] flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <History className="w-4 h-4 text-gray-500" />
                  <h3 className="font-black text-white uppercase tracking-[0.2em] text-[11px]">Real-Time Block Ledger</h3>
                </div>
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-[0.3em] animate-pulse">Syncing Decimals...</span>
              </div>
              <div className="max-h-[400px] overflow-y-auto no-scrollbar">
                <table className="w-full text-left text-xs mono">
                  <thead className="text-gray-500 uppercase border-b border-white/5 sticky top-0 glass">
                    <tr>
                      <th className="px-8 py-4 font-bold tracking-widest">Timestamp</th>
                      <th className="px-8 py-4 font-bold tracking-widest">OB Quote</th>
                      <th className="px-8 py-4 font-bold tracking-widest">Delta Vol</th>
                      <th className="px-8 py-4 font-bold tracking-widest">Verification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.03]">
                    {stockHistory.slice().reverse().map((data, i) => (
                      <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                        <td className="px-8 py-4 text-gray-400">{data.time}</td>
                        <td className="px-8 py-4 font-bold text-white group-hover:text-yellow-500 transition-colors">
                          {data.price.toFixed(4)}
                        </td>
                        <td className={`px-8 py-4 font-bold ${data.volatility > 0.5 ? 'text-yellow-500' : 'text-gray-500'}`}>
                          {data.volatility.toFixed(6)}%
                        </td>
                        <td className="px-8 py-4">
                          <span className="px-2 py-1 rounded-md bg-white/5 text-[9px] font-black uppercase text-gray-500 group-hover:text-emerald-500 group-hover:bg-emerald-500/10 transition-all">Cleared</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Sidebar Section */}
          <div className="lg:col-span-4 space-y-10">
            {/* Liquidity Overview */}
            <div className="glass rounded-[2.5rem] p-10 border border-white/5 relative overflow-hidden">
              <div className="flex items-center gap-3 mb-8">
                <Wallet className="w-4 h-4 text-gray-500" />
                <h3 className="text-[11px] text-gray-500 uppercase tracking-[0.3em] font-black">Asset Liquidity Bridge</h3>
              </div>
              <div className="space-y-8">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2">Total Eurobeyond Balance</p>
                  <p className="text-4xl font-black text-white mono leading-none tracking-tighter">
                    {formatEuroBeyond(account.balance)}
                  </p>
                </div>
                <div className="h-[1px] w-full bg-white/5"></div>
                <div className="grid grid-cols-1 gap-6">
                  <div className="bg-yellow-500/5 p-6 rounded-3xl border border-yellow-500/10">
                    <p className="text-[10px] text-yellow-500 uppercase tracking-widest font-bold mb-1">Founder's Stake (10%)</p>
                    <p className="text-xl font-bold text-white mono">{formatEuroBeyond(account.equity * 0.1)}</p>
                    <p className="text-[9px] text-gray-500 uppercase mt-2 font-bold italic">Held by Hermani Simoes</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-1">Ouro Branco Units</p>
                    <p className="text-xl font-bold text-white mono">{account.ouroBrancoUnits.toLocaleString()} <span className="text-xs text-gray-500 ml-1">UNITS</span></p>
                  </div>
                </div>
              </div>
            </div>
            
            <TransferPanel onTransfer={handleTransfer} balance={account.balance} />

            {/* Quatri Metrics */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Scale', val: 'Quatri Trillionario', color: 'text-white', icon: LayoutDashboard },
                { label: 'Network', val: 'Decentralised', color: 'text-blue-400', icon: Globe },
                { label: 'Market', val: 'Seconds', color: 'text-yellow-500', icon: Zap },
                { label: 'Latency', val: '< 1ms Execution', color: 'text-emerald-500', icon: ShieldCheck }
              ].map((stat, i) => (
                <div key={i} className="glass p-5 rounded-2xl border border-white/5 text-center flex flex-col items-center justify-center gap-2">
                  <stat.icon className={`w-4 h-4 ${stat.color} opacity-50`} />
                  <div>
                    <p className="text-[9px] text-gray-500 uppercase tracking-widest font-black mb-1">{stat.label}</p>
                    <p className={`text-[10px] font-black uppercase ${stat.color}`}>{stat.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Persistent Footer Disclaimer */}
      <footer className="mt-20 px-8 py-10 border-t border-white/5 text-center">
        <p className="text-[10px] text-gray-600 uppercase tracking-[0.4em] font-medium leading-loose">
          Let See - Ouro Branco Trade &copy; {currentTime.getFullYear()} // Quatri Trillionario Global Assets Management<br/>
          Institutional Access Only // Real-Time Liquidity Deployment Enabled
        </p>
      </footer>
    </div>
  );
};

export default App;
