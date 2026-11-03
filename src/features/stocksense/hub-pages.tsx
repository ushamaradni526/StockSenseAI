import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { AlertTriangle, Gauge, History, Inbox, LoaderCircle, RefreshCw, Search, WalletCards } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, type Signal, type Stock } from "./api";
import { useStockSense } from "./app-context";
import { PageFrame, Panel } from "./shell";

/* ---------- Reusable states ---------- */
export function LoadingState({ label = "Loading…" }: { label?: string }) { return <div className="grid min-h-32 place-items-center text-sm text-muted-foreground"><span className="flex items-center gap-2"><LoaderCircle className="size-4 animate-spin" />{label}</span></div>; }
export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) { return <div className="grid min-h-32 place-items-center gap-3 rounded-md border border-loss/30 bg-loss/5 p-4 text-center text-sm text-loss" role="alert"><AlertTriangle className="size-5" /><p>{message}</p>{onRetry && <Button size="sm" variant="outline" onClick={onRetry}><RefreshCw className="size-4" />Retry</Button>}</div>; }
export function EmptyState({ children }: { children: ReactNode }) { return <div className="grid min-h-32 place-items-center gap-2 rounded-md border border-dashed border-terminal-line p-4 text-center text-sm text-muted-foreground"><Inbox className="size-5" />{children}</div>; }

export function useAsync<T>(fn: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null), [error, setError] = useState<string | null>(null), [loading, setLoading] = useState(true);
  const run = useCallback(async () => { setLoading(true); setError(null); try { setData(await fn()); } catch (e) { setError(e instanceof Error ? e.message : "Couldn't load data."); } finally { setLoading(false); } }, deps); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { void run(); }, [run]);
  return { data, error, loading, reload: run };
}

const money = (v?: number) => v === undefined || Number.isNaN(v) ? "—" : `₹${v.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const tone = (v?: number) => (v ?? 0) >= 0 ? "text-market" : "text-loss";
const Stat = ({ label, value, className = "" }: { label: string; value: string; className?: string }) => <div className="min-w-0"><small className="block truncate text-[11px] text-muted-foreground">{label}</small><strong className={`block truncate font-mono text-base ${className}`}>{value}</strong></div>;
const Badge = ({ v }: { v: string }) => <span className={`inline-flex min-w-14 justify-center rounded px-2 py-0.5 text-[11px] font-bold ${v === "BUY" ? "bg-market/15 text-market" : v === "SELL" ? "bg-loss/15 text-loss" : "bg-warning/15 text-warning"}`}>{v}</span>;

/* ---------- Portfolio ---------- */
export function PortfolioPage() {
  const { refreshPortfolio } = useStockSense();
  const { data, error, loading, reload } = useAsync(() => api.portfolio());
  const [closing, setClosing] = useState<string | null>(null);
  const close = async (symbol: string, price?: number) => {
    setClosing(symbol);
    try { const r = await api.close({ symbol, exit_price: price ?? 0, exit_reason: "MANUAL" }); toast.success(r.message || "Position closed"); await reload(); await refreshPortfolio(); }
    catch (e) { toast.error(e instanceof Error ? e.message : "Couldn't close position"); } finally { setClosing(null); }
  };
  return <PageFrame title="Portfolio" description="Capital, open positions and live P&L" actions={<Button variant="outline" size="sm" onClick={reload}><RefreshCw className="size-4" />Refresh</Button>}>
    {loading && !data ? <LoadingState label="Loading portfolio…" /> : error ? <ErrorState message={error} onRetry={reload} /> : data && <div className="space-y-4">
      <Panel title="Summary" icon={WalletCards}><div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        <Stat label="Starting capital" value={money(data.starting_capital)} /><Stat label="Available" value={money(data.paper_balance)} /><Stat label="Invested" value={money(data.invested_amount)} />
        <Stat label="Current value" value={money(data.current_value)} /><Stat label="Total P&L" value={money(data.total_pnl)} className={tone(data.total_pnl)} /><Stat label="Return" value={`${data.total_pnl_pct.toFixed(2)}%`} className={tone(data.total_pnl_pct)} />
      </div></Panel>
      <Panel title={`Open positions (${data.positions.length})`} icon={WalletCards}>
        {!data.positions.length ? <EmptyState>No open positions. Place a paper trade from AI Signals.</EmptyState> : <>
          <div className="hidden overflow-x-auto md:block"><table className="w-full text-sm"><thead className="text-left text-xs text-muted-foreground"><tr>{["Stock", "Side", "Qty", "Entry", "LTP", "SL", "Target", "P&L", ""].map(h => <th key={h} className="px-2 py-2 font-medium">{h}</th>)}</tr></thead>
            <tbody>{data.positions.map(p => <tr key={p.symbol} className="border-t border-terminal-line"><td className="px-2 py-2"><strong>{p.symbol.replace(".NS", "")}</strong><small className="block text-muted-foreground">{p.company_name}</small></td><td className="px-2"><Badge v={p.action} /></td><td className="px-2 font-mono">{p.quantity}</td><td className="px-2 font-mono">{money(p.entry_price)}</td><td className="px-2 font-mono">{money(p.current_price)}</td><td className="px-2 font-mono text-loss">{money(p.stop_loss)}</td><td className="px-2 font-mono text-market">{money(p.target1)}</td><td className={`px-2 font-mono ${tone(p.pnl)}`}>{money(p.pnl)}</td><td className="px-2 text-right"><Button size="sm" variant="outline" disabled={closing === p.symbol} onClick={() => close(p.symbol, p.current_price)}>{closing === p.symbol ? "Closing…" : "Close"}</Button></td></tr>)}</tbody></table></div>
          <div className="space-y-3 md:hidden">{data.positions.map(p => <div key={p.symbol} className="rounded-md border border-terminal-line bg-terminal-soft p-3"><div className="flex items-center justify-between gap-2"><strong>{p.symbol.replace(".NS", "")}</strong><Badge v={p.action} /></div><div className="mt-3 grid grid-cols-3 gap-3"><Stat label="Qty" value={String(p.quantity)} /><Stat label="Entry" value={money(p.entry_price)} /><Stat label="LTP" value={money(p.current_price)} /><Stat label="SL" value={money(p.stop_loss)} className="text-loss" /><Stat label="Target" value={money(p.target1)} className="text-market" /><Stat label="P&L" value={money(p.pnl)} className={tone(p.pnl)} /></div><Button className="mt-3 h-11 w-full" variant="outline" disabled={closing === p.symbol} onClick={() => close(p.symbol, p.current_price)}>{closing === p.symbol ? "Closing…" : "Close position"}</Button></div>)}</div>
        </>}
      </Panel>
    </div>}
  </PageFrame>;
}

/* ---------- Stock Analysis ---------- */
export function AnalysisPage() {
  const { confidence } = useStockSense();
  const stocks = useAsync(() => api.stocks("all"));
  const [symbol, setSymbol] = useState<string>("");
  const [busy, setBusy] = useState(false), [error, setError] = useState<string | null>(null), [result, setResult] = useState<Signal | null>(null);
  const run = async () => {
    if (!symbol) return; setBusy(true); setError(null); setResult(null);
    try { const r = await api.analyze({ symbols: [symbol], confidence_threshold: confidence }); if (!r.signals[0]) throw new Error("No analysis returned for this stock."); setResult(r.signals[0]); }
    catch (e) { setError(e instanceof Error ? e.message : "Analysis failed."); } finally { setBusy(false); }
  };
  return <PageFrame title="Stock Analysis" description="Run an AI analysis on a single stock">
    <div className="grid min-w-0 gap-4 lg:grid-cols-[340px_minmax(0,1fr)]">
      <Panel title="Choose a stock" icon={Search}>
        {stocks.loading ? <LoadingState /> : stocks.error ? <ErrorState message={stocks.error} onRetry={stocks.reload} /> : <div className="space-y-3">
          <Select value={symbol} onValueChange={setSymbol}><SelectTrigger className="h-11"><SelectValue placeholder="Select stock" /></SelectTrigger><SelectContent>{(stocks.data?.stocks ?? []).map((s: Stock) => <SelectItem key={s.symbol} value={s.symbol}>{s.symbol.replace(".NS", "")} · {s.name}</SelectItem>)}</SelectContent></Select>
          <Button className="h-11 w-full" disabled={!symbol || busy} onClick={run}>{busy ? <><LoaderCircle className="size-4 animate-spin" />Analysing…</> : "Analyse"}</Button>
        </div>}
      </Panel>
      <Panel title="Result" icon={Gauge}>
        {busy ? <LoadingState label="Running AI analysis…" /> : error ? <ErrorState message={error} onRetry={run} /> : !result ? <EmptyState>Select a stock and click Analyse.</EmptyState> : <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><Badge v={result.signal} /><h3 className="mt-2 text-xl font-bold">{result.symbol.replace(".NS", "")}</h3><p className="text-xs text-muted-foreground">{result.company_name} · {result.sector}</p></div><div className="text-right"><small className="text-muted-foreground">Confidence</small><strong className="block font-mono text-2xl text-scan">{result.confidence.toFixed(0)}%</strong></div></div>
          <div className="grid grid-cols-2 gap-4 border-t border-terminal-line pt-4 sm:grid-cols-4"><Stat label="Price" value={money(result.current_price)} /><Stat label="Target 1" value={money(result.target1)} className="text-market" /><Stat label="Target 2" value={money(result.target2)} className="text-market" /><Stat label="Stop loss" value={money(result.stop_loss)} className="text-loss" /><Stat label="RSI" value={String(result.rsi ?? "—")} /><Stat label="VWAP" value={money(result.vwap)} /><Stat label="R:R" value={String(result.rr_ratio ?? "—")} /><Stat label="1h trend" value={result.trend_1h ?? "—"} /></div>
          <div className="space-y-2 text-sm"><p>{result.reasoning}</p><p className="text-muted-foreground">{result.technical_summary}</p><p className="text-muted-foreground">{result.historical_note}</p></div>
        </div>}
      </Panel>
    </div>
  </PageFrame>;
}

/* ---------- Scan History ---------- */
export function ScanHistoryPage() {
  const { data, error, loading, reload } = useAsync(() => api.signals());
  const [q, setQ] = useState(""), [kind, setKind] = useState("all");
  const list = useMemo(() => (data?.signals ?? []).filter(s => (kind === "all" || s.signal === kind) && (s.symbol + s.company_name).toLowerCase().includes(q.toLowerCase())), [data, q, kind]);
  return <PageFrame title="Scan History" description="Every signal produced by past AI scans" actions={<Button variant="outline" size="sm" onClick={reload}><RefreshCw className="size-4" />Refresh</Button>}>
    <Panel title="Signals" icon={History}>
      <div className="mb-4 grid gap-3 sm:grid-cols-[minmax(0,1fr)_160px]"><Input placeholder="Search stock" value={q} onChange={e => setQ(e.target.value)} className="h-11" /><Select value={kind} onValueChange={setKind}><SelectTrigger className="h-11"><SelectValue /></SelectTrigger><SelectContent>{["all", "BUY", "SELL", "NEUTRAL", "AVOID"].map(k => <SelectItem key={k} value={k}>{k === "all" ? "All signals" : k}</SelectItem>)}</SelectContent></Select></div>
      {loading && !data ? <LoadingState label="Loading scan history…" /> : error ? <ErrorState message={error} onRetry={reload} /> : !list.length ? <EmptyState>{data?.signals.length ? "No signals match your filters." : "No scans yet. Run a scan from the Dashboard."}</EmptyState> :
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{list.map((s, i) => <div key={`${s.signal_id}-${i}`} className="min-w-0 rounded-md border border-terminal-line bg-terminal-soft p-3"><div className="flex items-center justify-between gap-2"><strong className="truncate">{s.symbol.replace(".NS", "")}</strong><Badge v={s.signal} /></div><p className="truncate text-xs text-muted-foreground">{s.company_name} · {s.sector}</p><div className="mt-3 grid grid-cols-3 gap-2"><Stat label="Conf." value={`${s.confidence.toFixed(0)}%`} /><Stat label="Price" value={money(s.current_price)} /><Stat label="SL" value={money(s.stop_loss)} className="text-loss" /></div></div>)}</div>}
    </Panel>
  </PageFrame>;
}
