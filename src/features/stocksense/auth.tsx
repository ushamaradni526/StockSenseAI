import { useState } from "react";
import { ChartNoAxesCombined, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

/** Login / Register screen. The trading server has no email+password login yet, so submissions never create a session. */
export function AuthScreen() {
  const [tab, setTab] = useState<"login" | "register" | "forgot">("login");
  const [name, setName] = useState(""), [email, setEmail] = useState(""), [password, setPassword] = useState(""), [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setNotice(null);
    const err: Record<string, string> = {};
    if (tab === "register" && name.trim().length < 2) err["name"] = "Enter your full name.";
    if (!emailOk(email)) err["email"] = "Enter a valid email address.";
    if (tab !== "forgot") {
      if (password.length < 8) err["password"] = "Password must be at least 8 characters.";
      if (tab === "register" && password !== confirm) err["confirm"] = "Passwords don't match.";
    }
    setErrors(err);
    if (Object.keys(err).length) return;
    setNotice(tab === "forgot"
      ? "Password reset isn't available yet — your StockSense trading server doesn't offer it."
      : "Sign-in isn't available yet — your StockSense trading server doesn't offer account login. Once it does, this screen will connect to it.");
  };

  const field = (id: string, label: string, input: React.ReactNode) => <div className="space-y-1.5"><Label htmlFor={id}>{label}</Label>{input}{errors[id] && <p className="text-xs text-loss">{errors[id]}</p>}</div>;
  const pw = (id: string, value: string, set: (v: string) => void, auto: string) => <div className="relative"><Input id={id} type={show ? "text" : "password"} autoComplete={auto} value={value} onChange={e => set(e.target.value)} className="h-11 pr-11" /><Button type="button" variant="ghost" size="icon" className="absolute right-0.5 top-0.5" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(s => !s)}>{show ? <EyeOff /> : <Eye />}</Button></div>;

  return <div className="grid min-h-screen place-items-center bg-background px-4 py-10">
    <div className="w-full max-w-md">
      <div className="mb-6 flex items-center justify-center gap-3"><span className="grid size-11 place-items-center rounded-md border border-terminal-line bg-terminal-soft text-market shadow-glow"><ChartNoAxesCombined className="size-6" /></span><div><strong className="block text-lg">StockSense AI</strong><small className="text-muted-foreground">Smarter Trades. Better Decisions.</small></div></div>
      <section className="rounded-md border border-terminal-line bg-card/85 p-5 shadow-panel sm:p-6">
        {tab !== "forgot" && <div className="mb-5 grid grid-cols-2 rounded-md bg-terminal-soft p-1">{(["login", "register"] as const).map(t => <button key={t} type="button" onClick={() => { setTab(t); setErrors({}); setNotice(null); }} className={`h-10 rounded text-sm font-semibold ${tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{t === "login" ? "Login" : "Create Account"}</button>)}</div>}
        {tab === "forgot" && <h1 className="mb-4 text-lg font-bold">Reset password</h1>}
        <form onSubmit={submit} noValidate className="space-y-4">
          {tab === "register" && field("name", "Full name", <Input id="name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} className="h-11" />)}
          {field("email", "Email", <Input id="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className="h-11" />)}
          {tab !== "forgot" && field("password", "Password", pw("password", password, setPassword, tab === "login" ? "current-password" : "new-password"))}
          {tab === "register" && field("confirm", "Confirm password", pw("confirm", confirm, setConfirm, "new-password"))}
          {tab === "login" && <button type="button" className="text-xs text-primary hover:underline" onClick={() => { setTab("forgot"); setErrors({}); setNotice(null); }}>Forgot password?</button>}
          <Button type="submit" className="h-11 w-full">{tab === "login" ? "Login" : tab === "register" ? "Create Account" : "Send reset link"}</Button>
          {tab === "forgot" && <Button type="button" variant="ghost" className="w-full" onClick={() => { setTab("login"); setNotice(null); }}>Back to login</Button>}
        </form>
        {notice && <p role="status" className="mt-4 flex gap-2 rounded-md border border-warning/40 bg-warning/10 p-3 text-xs text-warning"><LockKeyhole className="size-4 shrink-0" />{notice}</p>}
      </section>
    </div>
  </div>;
}
