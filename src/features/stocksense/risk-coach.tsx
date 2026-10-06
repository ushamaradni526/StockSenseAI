import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Brain, LoaderCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { analyzeRisk } from "@/lib/risk-coach.functions";
import { api } from "./api";
import { useStockSense } from "./app-context";
import { PageFrame, Panel } from "./shell";

function Markdown({ text }: { text: string }) {
  return <div className="space-y-2 text-sm leading-relaxed">{text.split("\n").map((line, i) => {
    const clean = line.replace(/\*\*(.+?)\*\*/g, "$1");
    if (/^#{1,3} /.test(line)) return <h3 key={i} className="pt-2 text-base font-bold text-scan">{clean.replace(/^#+ /, "")}</h3>;
    if (/^\s*[-*] /.test(line)) return <p key={i} className="pl-4 before:-ml-3 before:mr-2 before:content-['•']">{clean.replace(/^\s*[-*] /, "")}</p>;
    if (!line.trim()) return null;
    return <p key={i}>{clean}</p>;
  })}</div>;
}

export function RiskCoachPage() {
  const { portfolio } = useStockSense();
  const run = useServerFn(analyzeRisk);
  const [positions, setPositions] = useState("");
  const [journal, setJournal] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadFromAccount = async () => {
    setPositions((portfolio?.positions || []).map(p => `${p.symbol} ${p.action} qty ${p.quantity} @ ₹${p.entry_price} SL ₹${p.stop_loss} T1 ₹${p.target1} P&L ₹${p.pnl ?? "n/a"}`).join("\n"));
    try {
      const { trades } = await api.trades();
      setJournal(trades.slice(0, 40).map(t => `${t.trade_date} ${t.symbol} ${t.action} qty ${t.quantity} entry ₹${t.entry_price} exit ₹${t.exit_price ?? "-"} SL ₹${t.stop_loss} ${t.status} P&L ₹${t.pnl ?? "-"} (${t.pnl_percent ?? "-"}%)`).join("\n"));
    } catch { setError("Couldn't load your journal — you can paste entries manually."); }
  };
  useEffect(() => { if (portfolio && !positions && !journal) void loadFromAccount(); }, [portfolio]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = async () => {
    if (!positions.trim() && !journal.trim()) { setError("Add positions or journal entries first."); return; }
    setLoading(true); setError(null); setResult(null);
    try { const r = await run({ data: { positions, journal, notes } }); if (r.ok) setResult(r.text); else setError(r.error); }
    catch { setError("Analysis failed. Please try again."); }
    finally { setLoading(false); }
  };

  return <PageFrame title="AI Risk Coach" description="Find recurring risk patterns in your trades and get personalised improvements">
    <div className="grid min-w-0 gap-4 lg:grid-cols-2">
      <Panel title="Your data" icon={Brain} action={<Button variant="ghost" size="sm" onClick={loadFromAccount}><RefreshCw className="size-4" />Reload</Button>}>
        <div className="space-y-3">
          <label className="block text-xs font-medium text-muted-foreground">Portfolio positions
            <Textarea className="mt-1 min-h-28 font-mono text-xs" value={positions} onChange={e => setPositions(e.target.value)} placeholder="e.g. RELIANCE BUY qty 10 @ ₹2900 SL ₹2860" /></label>
          <label className="block text-xs font-medium text-muted-foreground">Recent journal entries
            <Textarea className="mt-1 min-h-40 font-mono text-xs" value={journal} onChange={e => setJournal(e.target.value)} placeholder="One trade per line" /></label>
          <label className="block text-xs font-medium text-muted-foreground">Notes (optional)
            <Textarea className="mt-1 min-h-16 text-xs" value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g. I tend to exit early when nervous" /></label>
          <Button className="h-11 w-full" onClick={submit} disabled={loading}>{loading ? <><LoaderCircle className="size-4 animate-spin" />Analysing…</> : "Analyse my risk"}</Button>
          {error && <p className="text-sm text-loss" role="alert">{error}</p>}
        </div>
      </Panel>
      <Panel title="Insights" icon={Brain}>
        {result ? <Markdown text={result} /> : <p className="text-sm text-muted-foreground">{loading ? "Reviewing your trades — this can take up to a minute." : "Your personalised risk report will appear here."}</p>}
        <p className="mt-4 text-[11px] text-muted-foreground">Educational insights only, not financial advice.</p>
      </Panel>
    </div>
  </PageFrame>;
}
