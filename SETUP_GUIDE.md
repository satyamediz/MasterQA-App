# S-ASTRA (MasterQA AI) - Setup

Do tareeke hain. **Tareeka 1 sabse aasaan hai (2 minute, koi server nahi).**

## Tareeka 1: Apni key daalo (seedha, recommended)
1. Gemini key lo (free): https://aistudio.google.com/apikey -> "Create API key" -> copy.
   (Optional: Groq key https://console.groq.com/keys, OpenAI key https://platform.openai.com/api-keys)
2. App kholo -> **S-ASTRA** (Home ka card / side menu) -> **"AI setup karo"**
   (ya Settings -> S-ASTRA (AI) -> "AI setup karo").
3. Key **ek hi box mein paste** karo. App khud pehchanta hai (Gemini `AIza...`, Groq `gsk_...`, OpenAI `sk-...`), test karta hai aur save kar leta hai. Hara tick + model ka naam dikhe = AI chalu. (Do keys ek saath paste kar sakte ho.)
4. Bas. Ab har question ke neeche **"S-ASTRA se samjhao"**, S-ASTRA chat, **Meri weakness** aur **Aaj ka plan** kaam karenge.

- Key sirf *isi phone/browser* mein save hoti hai. App ki files, GitHub ya kisi server par kabhi nahi jaati.
- Har phone/browser par ek baar key daalni padti hai. Doosre students ko apni key daalni hogi (ya tumhara Worker, neeche).
- Kai keys daalo to ek fail hone par doosri apne aap chalti hai (Groq -> Gemini -> OpenAI).
- Keys hatane ke liye: setup sheet -> "hatao" ya "Sab keys hatao".

## Tareeka 2 (optional): Cloudflare Worker - sab students ke liye bina key ke
Isme keys Cloudflare ke Secret mein rehti hain aur app Worker ko call karta hai.
1. dash.cloudflare.com par free account -> Workers & Pages -> Create -> Create Worker -> naam `masterqa-ai` -> Deploy -> Edit code.
2. `worker/worker.js` ka poora code paste karo -> Deploy.
3. Settings -> Variables and Secrets: Secret `GROQ_API_KEY` / `GEMINI_API_KEY` / `OPENAI_API_KEY` (jo jo ho), Text `ALLOWED_ORIGINS` = `https://satyamediz.github.io`.
   Optional Text: `AI_ORDER`, `GROQ_MODEL`, `GEMINI_MODEL`, `OPENAI_MODEL`, `DAILY_LIMIT` (+ KV binding `RL`).
4. Test: app mein S-ASTRA setup sheet -> **Connection check** (ya Settings -> S-ASTRA -> Connection check). Ye Worker aur apni keys ko test karke Hinglish mein batata hai kya galat hai
   (URL, secret ya `ALLOWED_ORIGINS`). Browser mein `.../?test=1` kholne se bhi har provider `"ok":true` dikhta hai.
   `ALLOWED_ORIGINS` mein sirf `https://satyamediz.github.io` likho, aage koi `/MasterQA-App` nahi.
5. `ai-config.js` mein `endpoint: "https://masterqa-ai.NAAM.workers.dev"` likho, commit karo.
Worker set hone par jis phone par apni key nahi hai wahan Worker use hota hai.

## Dikkat aaye to
- "AI abhi setup nahi hai": setup sheet kholke key daalo.
- Test mein "key galat hai (401/403)": key dobara poori copy karke paste karo (aage-peeche space na ho).
- "limit (429)": free limit lagi hai, thodi der baad chalega (ya doosri key bhi daalo).
- Groq/OpenAI par "connect nahi hua": internet theek ho to Gemini key use karo (browser kuch providers ko block kar sakta hai).
- App purana dikh raha hai: installed app band karke 2 baar kholo (update aata hai).
- Free plan par AI company questions ko apna product behtar karne ke liye use kar sakti hai - isliye personal jaankari kabhi mat likhna.
