import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChartNoAxesCombined, Eye, EyeOff, LoaderCircle, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useStockSense } from "./app-context";
import { authService } from "./auth-service";

type Mode = "login" | "register" | "forgot";
const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());

export function AuthScreen({ mode }: { mode: Mode }) {
  const { login, register } = useStockSense();
  const navigate = useNavigate();
  const [name, setName] = useState(""), [email, setEmail] = useState(""), [password, setPassword] = useState(""), [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false), [busy, setBusy] = useState(false), [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setFormError(null);
    const err: Record<string, string> = {};
    if (mode === "register" && name.trim().length < 2) err["name"] = "Enter your full name.";
    if (!emailOk(email)) err["email"] = "Enter a valid email address.";
    if (mode !== "forgot" && password.length < 8) err["password"] = "Password must be at least 8 characters.";
    if (mode === "register" && password !== confirm) err["confirm"] = "Passwords don't match.";
    setErrors(err);
    if (Object.keys(err).length) return;
    setBusy(true);
    try {
      if (mode === "login") await login(email, password);
      else if (mode === "register") await register(name, email, password);
      else { await authService.forgotPassword(email); setSent(true); return; }
      navigate({ to: "/", replace: true });
    } catch (x) { setFormError(x instanceof Error ? x.message : "Something went wrong."); }
    finally { setBusy(false); }
  };

  const field = (id: string, label: string, input: React.ReactNode) => <div className="space-y-1.5"><Label htmlFor={id}>{label}</Label>{input}{errors[id] && <p className="text-xs text-loss">{errors[id]}</p>}</div>;
  const pw = (id: string, value: string, set: (v: string) => void, auto: string) => <div className="relative"><Input id={id} type={show ? "text" : "password"} autoComplete={auto} value={value} onChange={e => set(e.target.value)} className="h-11 pr-11" /><Button type="button" variant="ghost" size="icon" className="absolute right-0.5 top-0.5" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow(s => !s)}>{show ? <EyeOff /> : <Eye />}</Button></div>;
  const title = mode === "login" ? "Welcome back" : mode === "register" ? "Create your account" : "Reset password";

  return <div className="grid min-h-screen place-items-center bg-background px-4 py-10">
    <div className="w-full max-w-md">
      <div className="mb-6 flex items-center justify-center gap-3"><span className="grid size-11 place-items-center rounded-md border border-terminal-line bg-terminal-soft text-market shadow-glow"><ChartNoAxesCombined className="size-6" /></span><div><strong className="block text-lg">StockSense AI Hub</strong><small className="text-muted-foreground">Smarter Trades. Better Decisions.</small></div></div>
      <section className="rounded-md border border-terminal-line bg-card/85 p-5 shadow-panel sm:p-6">
        <h1 className="text-lg font-bold">{title}</h1>
        <p className="mb-5 mt-1 text-xs text-muted-foreground">{mode === "forgot" ? "We'll email you a reset link." : "Demo mode — accounts are stored only in this browser."}</p>
        {sent ? <div className="space-y-4 text-sm"><p className="flex gap-2 rounded-md border border-market/40 bg-market/10 p-3 text-market"><MailCheck className="size-4 shrink-0" />If an account exists for {email}, a reset link is on its way (demo).</p><Button asChild variant="outline" className="w-full"><Link to="/login">Back to login</Link></Button></div> :
        <form onSubmit={submit} noValidate className="space-y-4">
          {mode === "register" && field("name", "Full name", <Input id="name" autoComplete="name" value={name} onChange={e => setName(e.target.value)} className="h-11" />)}
          {field("email", "Email", <Input id="email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className="h-11" />)}
          {mode !== "forgot" && field("password", "Password", pw("password", password, setPassword, mode === "login" ? "current-password" : "new-password"))}
          {mode === "register" && field("confirm", "Confirm password", pw("confirm", confirm, setConfirm, "new-password"))}
          {mode === "login" && <Link to="/forgot-password" className="block text-xs text-primary hover:underline">Forgot password?</Link>}
          {formError && <p role="alert" className="rounded-md border border-loss/40 bg-loss/10 p-3 text-xs text-loss">{formError}</p>}
          <Button type="submit" className="h-11 w-full" disabled={busy}>{busy && <LoaderCircle className="size-4 animate-spin" />}{mode === "login" ? "Login" : mode === "register" ? "Create Account" : "Send reset link"}</Button>
          <p className="text-center text-xs text-muted-foreground">{mode === "login" ? <>New here? <Link to="/register" className="text-primary hover:underline">Create an account</Link></> : <>Already have an account? <Link to="/login" className="text-primary hover:underline">Login</Link></>}</p>
        </form>}
      </section>
    </div>
  </div>;
}
