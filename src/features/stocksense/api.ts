export type Stock = { symbol: string; name: string; sector: string; isBudget?: boolean };
export type Guard = { passed?: boolean; blocked?: boolean; reason?: string; rr_ratio?: number };
export type Signal = {
  signal_id?: number | null; symbol: string; company_name: string; sector: string;
  current_price?: number; signal: "BUY" | "SELL" | "AVOID" | "NEUTRAL"; confidence: number;
  approved?: boolean; entry_low?: number; entry_high?: number; target1?: number; target2?: number;
  stop_loss?: number; rr_ratio?: number; sl_hit_probability?: number; risk_level?: string;
  trend_1h?: string; rsi?: number; vwap?: number; rvol?: number; news_summary?: string;
  technical_summary?: string; historical_note?: string; reasoning?: string;
  guard_details?: Record<string, Guard>; guards?: Record<string, Guard>; scalp_mode?: boolean;
};
export type Position = { symbol:string; company_name:string; action:"BUY"|"SELL"; entry_price:number; quantity:number; stop_loss:number; target1:number; target2:number; pnl?:number; current_price?:number; peak_pnl?:number; trailing_sl?:number };
export type Trade = Position & { id:number; exit_price?:number; status:string; pnl?:number; pnl_percent?:number; trade_date:string; opened_at:string };
export type Portfolio = { paper_balance:number; starting_capital?:number; invested_amount?:number; current_value?:number; total_pnl:number; total_pnl_pct:number; open_positions:number; positions:Position[] };
export type NiftyStatus = { blocked:boolean; nifty_change_pct:number; reason:string; is_market_open:boolean; market_message:string; nifty_price?:number };
export type Stats = { total_trades:number; wins:number; losses:number; net_pnl:number; avg_pnl_pct:number };
export type User = { google_id:string; email:string; name:string; picture?:string; joined_at?:string };
export type Trial = { has_pass?:boolean; active_pass?:string; trial_active?:boolean; days_left?:number };
export type Saas = { pricing_plans:Array<{id:string;name:string;duration:string;price:number;daily_cost:string;tag:string;features:string[]}>; broker_partners:Array<{name:string;logo:string;badge:string;referral_url:string;description:string}>; performance:{win_rate:string;total_trades:number;net_pnl:number;active_guards:number;guards_status:string}; trial_status:{days_remaining:number;message:string} };

export const API_BASE=((import.meta.env["VITE_API_BASE_URL"] as string|undefined)||"").replace(/\/+$/,"");
export const apiUrl=(path:string)=>`${API_BASE}${path}`;
async function json<T>(path:string, init?:RequestInit):Promise<T>{
  const response=await fetch(apiUrl(path),{...init,headers:{"Content-Type":"application/json",...(init?.headers||{})}});
  if(!response.ok){ let message=response.status===404?"Trading server not connected — StockSense backend is unreachable.":`Request failed (${response.status})`; try{const body=await response.json(); message=body.detail||body.message||message}catch{} throw new Error(message)}
  return response.json() as Promise<T>;
}
const httpApi={
  nifty:()=>json<NiftyStatus>("/api/nifty-status"),
  stocks:(category="all")=>json<{stocks:Stock[];total:number}>(`/api/stocks?category=${category}`),
  budget:()=>json<{stocks:Stock[];total:number}>("/api/stocks/budget"),
  price:(symbol:string)=>json<{symbol:string;price:number;day_high:number;day_low:number;prev_close:number;suggestions:Record<"BUY"|"SELL",{sl:number;t1:number;t2:number}>}>(`/api/stock-price/${symbol.replace(".NS","").replace(".BO","")}`),
  analyze:(payload:{symbols?:string[];confidence_threshold:number;category?:string})=>json<{signals:Signal[];qualified:number;analyzed:number}>("/api/analyze",{method:"POST",body:JSON.stringify(payload)}),
  portfolio:()=>json<Portfolio>("/api/paper/portfolio"),
  trades:()=>json<{trades:Trade[]}>("/api/journal/trades"),
  signals:()=>json<{signals:Signal[]}>("/api/journal/signals"),
  weekly:()=>json<Stats>("/api/journal/weekly"), monthly:()=>json<Stats>("/api/journal/monthly"),
  saas:()=>json<Saas>("/api/saas/summary"), telegram:()=>json<{configured:boolean;has_token:boolean;has_chat_id:boolean}>("/api/telegram/status"),
  telegramTest:()=>json<{success:boolean;message:string}>("/api/telegram/test",{method:"POST"}),
  auth:(profile:{google_id:string;email:string;name:string;picture?:string})=>json<{success:boolean;user:User;trial:Trial}>("/api/auth/google",{method:"POST",body:JSON.stringify(profile)}),
  order:(payload:Record<string,unknown>)=>json<{success:boolean;message?:string}>("/api/paper/buy-sell",{method:"POST",body:JSON.stringify(payload)}),
  manual:(payload:Record<string,unknown>)=>json<{success:boolean;message?:string}>("/api/paper/manual-order",{method:"POST",body:JSON.stringify(payload)}),
  close:(payload:{symbol:string;exit_price:number;exit_reason:string})=>json<{success:boolean;message?:string;pnl?:number}>("/api/paper/close",{method:"POST",body:JSON.stringify(payload)}),
  reset:()=>json<{message:string;balance:number}>("/api/paper/reset",{method:"POST"}),
};

import { mockApi } from "./mock";
/** Mock data until VITE_API_BASE_URL is set (or VITE_USE_MOCK="false" for same-origin /api). */
export const USE_MOCK = !API_BASE && import.meta.env["VITE_USE_MOCK"] !== "false";
export const api: typeof httpApi = USE_MOCK ? (mockApi as unknown as typeof httpApi) : httpApi;
