export async function POST(req) {
  try {
    const { name, phone, email, message } = await req.json();
    if (!name || !phone || !email || !message) {
      return Response.json({ ok: false, error: 'Barcha maydonlarni to‘ldiring.' }, { status: 400 });
    }
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) {
      return Response.json({ ok: false, error: 'Telegram sozlamalari topilmadi.' }, { status: 500 });
    }
    const text = `📩 Yangi xabar — Portfolio sayti\n\n👤 Ism: ${name}\n📞 Telefon: ${phone}\n📧 Email: ${email}\n\n💬 Xabar:\n${message}`;
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    if (!res.ok) return Response.json({ ok: false, error: 'Telegramga yuborilmadi.' }, { status: 500 });
    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ ok: false, error: 'Server xatosi.' }, { status: 500 });
  }
}
