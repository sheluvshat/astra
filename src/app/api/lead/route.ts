import { NextResponse } from "next/server";

/**
 * Lead intake endpoint.
 *
 * Works out of the box (accepts + logs the lead). To actually receive leads,
 * set these env vars in `.env.local` (see `.env.local.example`):
 *   TELEGRAM_BOT_TOKEN — token from @BotFather
 *   TELEGRAM_CHAT_ID   — your chat / channel id
 * When both are present the lead is forwarded to Telegram.
 */
export async function POST(req: Request) {
  let data: { name?: string; contact?: string; message?: string };
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  const name = (data.name ?? "").trim();
  const contact = (data.contact ?? "").trim();
  const message = (data.message ?? "").trim();

  if (name.length < 2 || contact.length < 3) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 422 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (token && chatId) {
    const text =
      `🆕 Новая заявка — Astra Agency\n\n` +
      `👤 Имя: ${name}\n` +
      `📞 Контакт: ${contact}\n` +
      (message ? `📝 Задача: ${message}\n` : "");
    try {
      const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
      });
      if (!res.ok) throw new Error(String(res.status));
    } catch (err) {
      console.error("[lead] telegram forward failed:", err);
      return NextResponse.json({ ok: false, error: "delivery" }, { status: 502 });
    }
  } else {
    // No integration configured yet — log so nothing is lost during setup.
    console.log("[lead] received (no Telegram configured):", { name, contact, message });
  }

  return NextResponse.json({ ok: true });
}
