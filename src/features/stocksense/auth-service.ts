// Auth service boundary. Currently a MOCK (browser-only, no real security) — replace these
// functions with calls to your own authentication system; the UI only depends on this interface.
import type { Trial, User } from "./api";

export type Session = { user: User; trial: Trial };
const KEY = "ss_mock_session";
const ACCOUNTS = "ss_mock_accounts";
const wait = () => new Promise(r => setTimeout(r, 600));
const accounts = (): Record<string, { name: string; password: string; joined_at: string }> => { try { return JSON.parse(localStorage.getItem(ACCOUNTS) || "{}"); } catch { return {}; } };
const toSession = (email: string, a: { name: string; joined_at: string }): Session => ({ user: { google_id: `mock-${email}`, email, name: a.name, joined_at: a.joined_at }, trial: { trial_active: true, days_left: 30 } });

export const authService = {
  isMock: true,
  restore(): Session | null { try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : null; } catch { return null; } },
  async login(email: string, password: string): Promise<Session> {
    await wait(); const e = email.trim().toLowerCase(); const a = accounts()[e];
    if (!a || a.password !== password) throw new Error("Incorrect email or password.");
    const s = toSession(e, a); localStorage.setItem(KEY, JSON.stringify(s)); return s;
  },
  async register(name: string, email: string, password: string): Promise<Session> {
    await wait(); const e = email.trim().toLowerCase(); const all = accounts();
    if (all[e]) throw new Error("An account with this email already exists.");
    all[e] = { name: name.trim(), password, joined_at: new Date().toISOString() }; localStorage.setItem(ACCOUNTS, JSON.stringify(all));
    const s = toSession(e, all[e]!); localStorage.setItem(KEY, JSON.stringify(s)); return s;
  },
  async forgotPassword(email: string): Promise<void> { await wait(); void email; },
  async logout(): Promise<void> { localStorage.removeItem(KEY); },
};
