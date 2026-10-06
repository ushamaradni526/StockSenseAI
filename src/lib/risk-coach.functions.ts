import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const Input = z.object({
  positions: z.string().max(20000),
  journal: z.string().max(30000),
  notes: z.string().max(4000).optional(),
});

const INSTRUCTIONS = `You are StockSense AI's risk coach for Indian intraday/swing paper traders (NSE, INR).
Analyse the trader's open positions and recent journal entries. Respond in concise Markdown with these sections:
## Recurring risk patterns — bullet list; each pattern cites concrete evidence (symbols, dates, numbers) from the data.
## Portfolio exposure — concentration, sector, position sizing, stop-loss distance issues.
## Personalised improvements — 4-6 specific, actionable rules the trader can adopt.
## Risk score — one line "Risk score: N/10" with a one-sentence reason.
Never invent trades not in the data. If data is thin, say so. This is educational, not financial advice. Keep under 450 words.`;

export const analyzeRisk = createServerFn({ method: "POST" })
  .inputValidator((d) => Input.parse(d))
  .handler(async ({ data }) => {
    const apiKey = process.env["LOVABLE_API_KEY"];
    if (!apiKey) return { ok: false as const, error: "AI is not configured for this app." };
    const { createOpenAI } = await import("@ai-sdk/openai");
    const { streamText } = await import("ai");
    const provider = createOpenAI({
      baseURL: "https://ai.gateway.lovable.dev/v1",
      apiKey,
      headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
    });
    let failure: unknown;
    try {
      const result = streamText({
        model: provider.responses("openai/gpt-6-astra"),
        instructions: INSTRUCTIONS,
        maxRetries: 0,
        onError: ({ error }) => { failure = error; },
        messages: [{ role: "user", content: `OPEN POSITIONS:\n${data.positions || "(none)"}\n\nRECENT JOURNAL ENTRIES:\n${data.journal || "(none)"}\n\nTRADER NOTES:\n${data.notes || "(none)"}` }],
        providerOptions: { openai: { forceReasoning: true, reasoningEffort: "medium", reasoningSummary: "auto", store: false, include: ["reasoning.encrypted_content"] } },
      } as Parameters<typeof streamText>[0]);
      const text = await result.text;
      if (!text.trim()) throw failure ?? new Error("The AI returned no analysis.");
      return { ok: true as const, text };
    } catch (e) {
      const err = (failure ?? e) as { statusCode?: number; message?: string };
      const status = err?.statusCode;
      const msg = status === 429 ? "Too many requests — please wait a moment and try again."
        : status === 402 ? "AI credits are used up for this workspace. Add credits to continue."
        : status === 403 ? "AI access is blocked for this workspace right now."
        : err?.message || "Analysis failed.";
      return { ok: false as const, error: msg };
    }
  });
