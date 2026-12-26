/* MasterQA - AI setting (OPTIONAL - zyadatar logon ko ise chhoona hi nahi hai)
 *
 * Sabse aasaan: app ke andar  S-ASTRA -> "AI setup karo"  mein apni key paste karo (SETUP_GUIDE.md, Tareeka 1).
 * Agar sab students ke liye bina key ka AI chahiye to apna Cloudflare Worker banao (Tareeka 2) aur uska URL yahan likho:
 *   endpoint: "https://masterqa-ai.TUMHARA-NAAM.workers.dev"
 * Groq / Gemini / OpenAI ki API keys yahan KABHI mat likhna.
 */
window.MQA_AI = { endpoint: "https://masterqa-ai.ediyamvision.workers.dev/" };
