/* MasterQA - AI setting (sirf yahi file badalni hai)
 *
 * endpoint: apne Cloudflare Worker ka URL, jaise  "https://masterqa-ai.TUMHARA-NAAM.workers.dev"
 *           Khali ("") rakhoge to app mein AI ke buttons dikhenge hi nahi (baaki sab normal chalega).
 * Groq / Gemini / OpenAI ki API keys yahan KABHI mat likhna.
 * Wo sirf Cloudflare Worker mein "Secret" ke roop mein rehti hain (steps: SETUP_GUIDE.md).
 */
window.MQA_AI = { endpoint: "https://masterqa-ai.ediyamvision.workers.dev/" };
