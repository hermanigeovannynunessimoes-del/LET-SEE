
import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { StockData } from '../types';

interface MarketChartProps {
  data: StockData[];
}

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass px-4 py-3 rounded-xl border border-yellow-500/40 shadow-2xl">
        <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest mb-1">{payload[0].payload.time}</p>
        <div className="flex items-center gap-2">
           <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
           <p className="text-sm font-black text-white mono">
             {payload[0].value.toLocaleString('en-US', { minimumFractionDigits: 4 })} OB
           </p>
        </div>
        <p className="text-[8px] text-yellow-500/60 font-bold uppercase mt-1">Delta: {payload[0].payload.volatility?.toFixed(6)}%</p>
      </div>
    );
  }
  return null;
};

const MarketChart: React.FC<MarketChartProps> = ({ data }) => {
  return (
    <div className="w-full h-[380px] mt-6 select-none relative">
      <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/5 to-transparent pointer-events-none"></div>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis 
            dataKey="time" 
            stroke="#444" 
            fontSize={9} 
            tickMargin={15}
            axisLine={false}
            tickLine={false}
            minTickGap={60}
            fontFamily="JetBrains Mono"
          />
          <YAxis 
            hide 
            domain={['auto', 'auto']}
          />
          <Tooltip 
            content={<CustomTooltip />} 
            cursor={{ stroke: 'rgba(251, 191, 36, 0.4)', strokeWidth: 1, strokeDasharray: '4 4' }}
          />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke="#fbbf24" 
            strokeWidth={2}
            fillOpacity={1} 
            fill="url(#colorPrice)" 
            animationDuration={300}
            isAnimationActive={true}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default MarketChart;
