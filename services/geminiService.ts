
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

export const getMarketInsights = async (currentPrice: number, history: any[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Context: Let See - Ouro Branco Trade. 
      Scale: Quatri Trillionario Assets. 
      Market Type: Strict Second-by-Second high-volatility trading.
      Current Quote: ${currentPrice} OB. 
      Founder Context: Hermani Simoes holds 10% equity.
      
      Analyze this rapid data: ${JSON.stringify(history.slice(-15))}. 
      
      Provide a maximum 3-sentence commentary. Use professional, high-stakes finance terminology. 
      Focus on the rapid liquidity expansion and the "seconds market" dynamics. 
      Be aggressive and visionary.`,
      config: {
        temperature: 0.85,
        thinkingConfig: { thinkingBudget: 0 }
      }
    });

    return response.text || "Liquidity pools stabilizing. Ouro Branco expansion entering next phase of quatri-trillionario growth.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Analyzing Ouro Branco sub-second oscillations. Trillionaire-scale growth patterns verified.";
  }
};
