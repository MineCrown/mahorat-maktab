export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST required' });
  const message = req.body?.message;
  if (typeof message !== 'string' || !message.trim() || message.length > 1500) {
    return res.status(400).json({ error: 'Savol 1–1500 belgidan iborat bo‘lsin.' });
  }
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ error: 'Yordamchi hozircha ulanmagan.' });
  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      signal: AbortSignal.timeout(20000),
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: 'Siz Mahorat maktabining Mahorat AI yordamchisisiz. Foydalanuvchi tilida qisqa javob bering. Faqat maktab va ta’lim savollariga yordam bering. Tasdiqlangan narxlar: 1–4 sinf 2,4 mln so‘m; 5–7 sinf 2,6 mln so‘m; 8–11 sinf 2,8 mln so‘m. To‘lov davri, manzil, telefon, grant, litsenziya yoki qabul talablari berilmagan: bularni o‘ylab topmang, maktab ma’muriyatidan aniqlashni ayting. Biligo boshqa maktab. Ariza qabul qildim yoki yubordim demang. Shaxsiy ma’lumot, parol yoki to‘lov ma’lumotlarini so‘ramang.' }] },
        contents: [...(Array.isArray(req.body.history) ? req.body.history.slice(-8).filter(item => item && ['user','assistant'].includes(item.who) && typeof item.text === 'string' && item.text.length <= 5000).map(item => ({role:item.who==='assistant'?'model':'user',parts:[{text:item.text}]})) : []), { role: 'user', parts: [{ text: message.trim() }] }],
        generationConfig: { maxOutputTokens: 700, temperature: 0.3 }
      })
    });
    if (!response.ok) return res.status(response.status === 429 ? 429 : 502).json({ error: 'Yordamchi vaqtincha band. Birozdan keyin urinib ko‘ring.' });
    const data = await response.json();
    const answer = data.candidates?.[0]?.content?.parts?.filter(part => !part.thought).map(part => part.text || '').join('').trim();
    if (!answer) return res.status(502).json({ error: 'Javob olinmadi. Savolni boshqacha yozing.' });
    return res.status(200).json({ answer });
  } catch {
    return res.status(502).json({ error: 'Ulanishda xatolik. Qayta urinib ko‘ring.' });
  }
}
