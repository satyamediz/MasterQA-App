# MasterQA AI - Setup Guide (Groq + Gemini + OpenAI)

Poori guide (Hinglish, step-by-step) Claude ke "MasterQA AI setup guide" document mein hai. Ye uska chhota roop hai.

**Rule:** API keys sirf Cloudflare Worker ke *Secret* mein. App, GitHub, `ai-config.js` ya chat mein kabhi nahi.

Flow: App -> Cloudflare Worker (keys yahan) -> Groq (pehle, fast) -> Gemini -> OpenAI. Jis provider ki key daali sirf wahi use hota hai.

## Steps
1. Keys ready: Groq (console.groq.com), Gemini (aistudio.google.com/apikey), OpenAI (platform.openai.com/api-keys, optional).
2. dash.cloudflare.com par free account.
3. Workers & Pages -> Create -> Create Worker -> naam `masterqa-ai` -> Deploy -> Edit code.
4. `worker/worker.js` ka poora code paste karo -> Deploy.
5. Settings -> Variables and Secrets:
   - Secret `GROQ_API_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY` (jo jo ho)
   - Text `ALLOWED_ORIGINS` = `https://satyamediz.github.io`
   - Optional Text: `AI_ORDER` (jaise `gemini,groq`), `GROQ_MODEL`, `GEMINI_MODEL`, `OPENAI_MODEL`, `DAILY_LIMIT` (+ KV binding `RL`)
6. Test: Worker link kholo -> `"providers"` dikhe. Phir link ke end mein `/?test=1` -> har provider `"ok":true`.
7. `ai-config.js` mein `endpoint: "https://masterqa-ai.NAAM.workers.dev"` likho, commit karo.
8. Installed app band karke 2 baar kholo. Home par "S-ASTRA" card dikhna chahiye.

## Dikkat aaye to
- AI (S-ASTRA) card nahi dikh raha: endpoint khali/galat, ya app purani cache mein hai (band karke dobara kholo).
- "API key kaam nahi kar rahi": `/?test=1` dekho, us provider ki key dobara paste karo.
- "busy (limit)": thodi der ruko, ya doosre provider ki key bhi daalo.
- Model error: us provider ka `*_MODEL` variable do (dashboard ke model list se naam).
- "Ye website allowed nahi hai": `ALLOWED_ORIGINS` sahi likho (end mein `/` nahi, `/MasterQA-App` nahi).
