
export interface StockData {
  time: string;
  price: number;
  volatility: number;
}

export interface UserAccount {
  balance: number; // In Eurobeyond
  equity: number;
  liquidity: number;
  ouroBrancoUnits: number;
  founderShare: number; // 10% for Hermani Simoes
}

export enum ViewState {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  MARKET = 'MARKET',
  TRANSFER = 'TRANSFER'
}

export interface MarketInsight {
  summary: string;
  prediction: string;
  volatilityLevel: 'High' | 'Medium' | 'Extreme';
}
