// Mock data source used until a real backend is connected (set VITE_API_BASE_URL to switch).
import type { NiftyStatus, Portfolio, Position, Saas, Signal, Stats, Stock, Trade, Trial, User } from "./api";

const wait = (ms = 450) => new Promise(r => setTimeout(r, ms + Math.random() * 250));
const STOCKS: Stock[] = [
  { symbol: "RELIANCE.NS", name: "Reliance Industries", sector: "Energy" },
  { symbol: "TCS.NS", name: "Tata Consultancy Services", sector: "IT" },
  { symbol: "INFY.NS", name: "Infosys", sector: "IT" },
  { symbol: "HDFCBANK.NS", name: "HDFC Bank", sector: "Banking" },
  { symbol: "ICICIBANK.NS", name: "ICICI Bank", sector: "Banking" },
  { symbol: "SBIN.NS", name: "State Bank of India", sector: "Banking" },
  { symbol: "ITC.NS", name: "ITC", sector: "FMCG" },
  { symbol: "LT.NS", name: "Larsen & Toubro", sector: "Infrastructure" },
  { symbol: "TATAMOTORS.NS", name: "Tata Motors", sector: "Auto" },
  { symbol: "SUNPHARMA.NS", name: "Sun Pharma", sector: "Pharma" },
  { symbol: "IDEA.NS", name: "Vodafone Idea", sector: "Telecom", isBudget: true },
  { symbol: "YESBANK.NS", name: "Yes Bank", sector: "Banking", isBudget: true },
  { symbol: "SUZLON.NS", name: "Suzlon Energy", sector: "Energy", isBudget: true },
  { symbol: "IRFC.NS", name: "IRFC", sector: "Finance", isBudget: true },
  { symbol: "NHPC.NS", name: "NHPC", sector: "Energy", isBudget: true },
];
const BASE: Record<string, number> = { RELIANCE: 2912, TCS: 4105, INFY: 1874, HDFCBANK: 1688, ICICIBANK: 1262, SBIN: 821, ITC: 468, LT: 3640, TATAMOTORS: 982, SUNPHARMA: 1795, IDEA: 14.2, YESBANK: 23.8, SUZLON: 64.5, IRFC: 152.3, NHPC: 91.4 };
const short = (s: string) => s.replace(".NS", "").replace(".BO", "");
const priceOf = (s: string) => { const b = BASE[short(s)] ?? 500; return +(b * (1 + (Math.random() - 0.5) * 0.01)).toFixed(2); };

function makeSignal(stock: Stock, i: number): Signal {
  const p = priceOf(stock.symbol); const kinds: Signal["signal"][] = ["BUY", "SELL", "NEUTRAL", "AVOID"];
  const signal = kinds[(stock.symbol.length + i) % 4]!; const up = signal !== "SELL";
  return { signal_id: 1000 + i, symbol: stock.symbol, company_name: stock.name, sector: stock.sector, current_price: p, signal,
    confidence: 70 + ((stock.symbol.length * 7 + i * 3) % 29), approved: signal === "BUY" || signal === "SELL",
    entry_low: +(p * 0.998).toFixed(2), entry_high: +(p * 1.002).toFixed(2), target1: +(p * (up ? 1.012 : 0.988)).toFixed(2), target2: +(p * (up ? 1.022 : 0.978)).toFixed(2),
    stop_loss: +(p * (up ? 0.993 : 1.007)).toFixed(2), rr_ratio: 1.8, sl_hit_probability: 28, risk_level: "Medium", trend_1h: up ? "Bullish" : "Bearish",
    rsi: 40 + (i * 5) % 30, vwap: +(p * 0.999).toFixed(2), rvol: 1.4,
    technical_summary: `${up ? "Higher lows" : "Lower highs"} on 15m, price ${up ? "above" : "below"} VWAP.`,
    news_summary: "Mock data — no live news.", historical_note: "Similar setups resolved toward target 62% of the time (mock).",
    reasoning: `${signal} bias from trend + VWAP alignment (mock analysis).`,
    guard_details: { sector_trend: { passed: true }, vwap: { passed: up }, nifty_macro: { passed: true }, risk_reward: { passed: true, rr_ratio: 1.8 } } };
}

let balance = 100000;
let positions: Position[] = [
  { symbol: "RELIANCE.NS", company_name: "Reliance Industries", action: "BUY", entry_price: 2895, quantity: 10, stop_loss: 2860, target1: 2940, target2: 2980 },
  { symbol: "INFY.NS", company_name: "Infosys", action: "SELL", entry_price: 1890, quantity: 15, stop_loss: 1910, target1: 1860, target2: 1840 },
];
balance -= positions.reduce((a, p) => a + p.entry_price * p.quantity, 0);
const today = new Date(); const day = (n: number) => new Date(today.getTime() - n * 864e5).toISOString().slice(0, 10);
let trades: Trade[] = [
  ["TCS.NS", "Tata Consultancy Services", "BUY", 4050, 4092, 5, 1], ["SBIN.NS", "State Bank of India", "BUY", 830, 818, 40, 2],
  ["ITC.NS", "ITC", "SELL", 472, 466, 60, 3], ["HDFCBANK.NS", "HDFC Bank", "BUY", 1700, 1681, 20, 5], ["LT.NS", "Larsen & Toubro", "BUY", 3600, 3655, 4, 8],
].map(([symbol, company_name, action, entry, exit, qty, ago], i) => {
  const e = entry as number, x = exit as number, q = qty as number, a = action as "BUY" | "SELL"; const pnl = (a === "BUY" ? x - e : e - x) * q;
  return { id: i + 1, symbol: symbol as string, company_name: company_name as string, action: a, entry_price: e, exit_price: x, quantity: q, stop_loss: e * 0.99, target1: e * 1.01, target2: e * 1.02,
    status: pnl >= 0 ? "TARGET_HIT" : "SL_HIT", pnl: +pnl.toFixed(2), pnl_percent: +((pnl / (e * q)) * 100).toFixed(2), trade_date: day(ago as number), opened_at: day(ago as number) };
});
let scanLog: Signal[] = STOCKS.slice(0, 8).map(makeSignal);

const live = () => positions.map(p => { const c = priceOf(p.symbol); const pnl = +((p.action === "BUY" ? c - p.entry_price : p.entry_price - c) * p.quantity).toFixed(2); return { ...p, current_price: c, pnl, peak_pnl: Math.max(pnl, 0) }; });
const stats = (list: Trade[]): Stats => { const w = list.filter(t => (t.pnl ?? 0) > 0).length; return { total_trades: list.length, wins: w, losses: list.length - w, net_pnl: +list.reduce((a, t) => a + (t.pnl ?? 0), 0).toFixed(2), avg_pnl_pct: list.length ? +(list.reduce((a, t) => a + (t.pnl_percent ?? 0), 0) / list.length).toFixed(2) : 0 }; };
const ok = (message: string) => ({ success: true, message });

export const mockApi = {
  nifty: async (): Promise<NiftyStatus> => { await wait(200); const h = new Date().getUTCHours() + 5.5; const open = new Date().getDay() % 6 !== 0 && h >= 9.25 && h < 15.5;
    return { blocked: false, nifty_change_pct: +((Math.random() - 0.4) * 1.2).toFixed(2), reason: "", is_market_open: open, market_message: open ? "Market Open (mock)" : "Market Closed (mock)", nifty_price: +(24350 + Math.random() * 80).toFixed(2) }; },
  stocks: async (category = "all") => { await wait(); const s = category === "budget" ? STOCKS.filter(x => x.isBudget) : category === "nifty50" ? STOCKS.filter(x => !x.isBudget) : STOCKS; return { stocks: s, total: s.length }; },
  budget: async () => { await wait(); const s = STOCKS.filter(x => x.isBudget); return { stocks: s, total: s.length }; },
  price: async (symbol: string) => { await wait(200); const p = priceOf(symbol); const sug = (up: boolean) => ({ sl: +(p * (up ? 0.993 : 1.007)).toFixed(2), t1: +(p * (up ? 1.012 : 0.988)).toFixed(2), t2: +(p * (up ? 1.022 : 0.978)).toFixed(2) });
    return { symbol, price: p, day_high: +(p * 1.008).toFixed(2), day_low: +(p * 0.991).toFixed(2), prev_close: +(p * 0.997).toFixed(2), suggestions: { BUY: sug(true), SELL: sug(false) } }; },
  analyze: async (payload: { symbols?: string[]; confidence_threshold: number; category?: string }) => { await wait(1400);
    const pool = payload.symbols?.length ? STOCKS.filter(s => payload.symbols!.some(x => short(x) === short(s.symbol))) : payload.category === "budget" ? STOCKS.filter(s => s.isBudget) : STOCKS.filter(s => !s.isBudget);
    const all = pool.map((s, i) => makeSignal(s, i + Date.now() % 7)); const signals = payload.symbols?.length ? all : all.filter(s => s.confidence >= Math.min(payload.confidence_threshold, 85));
    scanLog = [...signals, ...scanLog].slice(0, 60); return { signals, qualified: signals.length, analyzed: all.length }; },
  portfolio: async (): Promise<Portfolio> => { await wait(250); const ps = live(); const invested = ps.reduce((a, p) => a + p.entry_price * p.quantity, 0); const closed = trades.reduce((a, t) => a + (t.pnl ?? 0), 0); const open = ps.reduce((a, p) => a + (p.pnl ?? 0), 0);
    return { paper_balance: +balance.toFixed(2), starting_capital: 100000, invested_amount: invested, current_value: invested + open, total_pnl: +(closed + open).toFixed(2), total_pnl_pct: +(((closed + open) / 100000) * 100).toFixed(2), open_positions: ps.length, positions: ps }; },
  trades: async () => { await wait(); return { trades: [...trades].sort((a, b) => b.trade_date.localeCompare(a.trade_date)) }; },
  signals: async () => { await wait(); return { signals: scanLog }; },
  weekly: async () => { await wait(); return stats(trades.filter(t => t.trade_date >= day(7))); },
  monthly: async () => { await wait(); return stats(trades); },
  saas: async (): Promise<Saas> => { await wait(); return {
    pricing_plans: [{ id: "day", name: "Day Pass", duration: "1 day", price: 49, daily_cost: "₹49/day", tag: "Try it", features: ["AI scans", "Paper trading"] }, { id: "month", name: "Monthly Pass", duration: "30 days", price: 799, daily_cost: "₹27/day", tag: "Popular", features: ["Unlimited scans", "Telegram alerts", "Risk Coach"] }],
    broker_partners: [{ name: "Zerodha", logo: "Z", badge: "Not connected", referral_url: "#", description: "Connect later via your trading server." }],
    performance: { win_rate: "60%", total_trades: trades.length, net_pnl: stats(trades).net_pnl, active_guards: 10, guards_status: "All active" }, trial_status: { days_remaining: 30, message: "30 days left (mock)" } }; },
  telegram: async () => { await wait(); return { configured: false, has_token: false, has_chat_id: false }; },
  telegramTest: async () => { await wait(); return { success: false, message: "Telegram isn't connected in mock mode." }; },
  auth: async (p: { google_id: string; email: string; name: string; picture?: string }) => { await wait(); return { success: true, user: { ...p, joined_at: new Date().toISOString() } as User, trial: { trial_active: true, days_left: 30 } as Trial }; },
  order: async (payload: Record<string, unknown>) => { await wait(); const symbol = String(payload["symbol"] ?? ""); const action = (payload["action"] === "SELL" ? "SELL" : "BUY") as "BUY" | "SELL"; const qty = Number(payload["quantity"] ?? 1); const price = Number(payload["entry_price"] ?? payload["price"] ?? priceOf(symbol));
    if (!symbol || qty <= 0) throw new Error("Symbol and quantity are required."); if (price * qty > balance) throw new Error("Not enough paper balance.");
    const st = STOCKS.find(s => short(s.symbol) === short(symbol)); balance -= price * qty;
    positions = [...positions.filter(p => short(p.symbol) !== short(symbol)), { symbol: st?.symbol ?? symbol, company_name: st?.name ?? symbol, action, entry_price: price, quantity: qty, stop_loss: Number(payload["stop_loss"] ?? price * 0.99), target1: Number(payload["target1"] ?? price * 1.01), target2: Number(payload["target2"] ?? price * 1.02) }];
    return ok(`Paper ${action} ${qty} × ${short(symbol)} @ ₹${price}`); },
  manual: async (payload: Record<string, unknown>) => mockApi.order(payload),
  close: async (payload: { symbol: string; exit_price: number; exit_reason: string }) => { await wait(); const p = positions.find(x => short(x.symbol) === short(payload.symbol)); if (!p) throw new Error("Position not found.");
    const pnl = +((p.action === "BUY" ? payload.exit_price - p.entry_price : p.entry_price - payload.exit_price) * p.quantity).toFixed(2);
    positions = positions.filter(x => x !== p); balance += p.entry_price * p.quantity + pnl;
    trades = [{ ...p, id: trades.length + 1, exit_price: payload.exit_price, status: payload.exit_reason || "MANUAL", pnl, pnl_percent: +((pnl / (p.entry_price * p.quantity)) * 100).toFixed(2), trade_date: day(0), opened_at: day(0) }, ...trades];
    return { success: true, message: `Closed ${short(p.symbol)}`, pnl }; },
  reset: async () => { await wait(); balance = 100000; positions = []; return { message: "Paper account reset", balance }; },
};
