import type { APIRoute } from "astro";
import nodemailer from "nodemailer";

// --- Rate limiting (in-memory, per IP) ---
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count++;
  return entry.count > RATE_LIMIT;
}

// --- HTML escaping ---
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  // Note: no Origin/Referer check — Cloudflare Turnstile is already domain-bound
  // (its token is only valid for the configured sitekey origin), and we have
  // honeypot + rate-limiting below. An origin allow-list adds no real security
  // here and only causes brittle behaviour across deploy environments.

  // --- Rate limiting ---
  const ip = clientAddress || request.headers.get("x-forwarded-for") || "unknown";
  if (isRateLimited(ip)) {
    return new Response(
      JSON.stringify({ message: "Zu viele Anfragen. Bitte später erneut versuchen." }),
      { status: 429 },
    );
  }

  const data = await request.formData();

  // --- Honeypot ---
  const honeypot = data.get("website");
  if (honeypot) {
    // Silently accept so bots think it worked
    return new Response(JSON.stringify({ message: "Nachricht erfolgreich versendet!" }), { status: 200 });
  }

  const name = data.get("name") as string;
  const email = data.get("email") as string;
  const subject = data.get("subject") as string;
  const message = data.get("message") as string;
  const turnstileToken = data.get("cf-turnstile-response");

  if (!subject || !email || !message || !name) {
    return new Response(
      JSON.stringify({
        message: "Bitte Felder prüfen!",
      }),
      { status: 400 }
    );
  }

  if (!turnstileToken) {
    return new Response(
      JSON.stringify({
        message: "Turnstile-Verifikation erforderlich!",
      }),
      { status: 400 }
    );
  }

  // Verify Turnstile token
  try {
    const verifyResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        secret: import.meta.env.TURNSTILE_SECRET_KEY,
        response: turnstileToken,
      }),
    });

    if (!verifyResponse.ok) {
      console.error(`Turnstile verification failed: ${verifyResponse.status}`);
      return new Response(
        JSON.stringify({
          message: "Turnstile-Verifikation fehlgeschlagen!",
        }),
        { status: 400 }
      );
    }

    const verifyData = await verifyResponse.json();

    if (!verifyData.success) {
      return new Response(
        JSON.stringify({
          message: "Turnstile-Verifikation fehlgeschlagen!",
        }),
        { status: 400 }
      );
    }
  } catch (err) {
    console.error("Turnstile verification error:", err);
    return new Response(
      JSON.stringify({
        message: "Verifikation fehlgeschlagen!",
      }),
      { status: 500 }
    );
  }

  // Configure transporter based on environment
  let transporter;

  if (import.meta.env.NODE_ENV === "development") {
    // Use Mailtrap for development
    transporter = nodemailer.createTransport({
      host: import.meta.env.MAILTRAP_HOST,
      port: import.meta.env.MAILTRAP_PORT,
      auth: {
        user: import.meta.env.MAILTRAP_USER,
        pass: import.meta.env.MAILTRAP_PASSWORD,
      },
    });
  } else {
    // Use production SMTP
    transporter = nodemailer.createTransport({
      host: import.meta.env.SMTP_HOST,
      port: 587,
      secure: false,
      auth: {
        user: import.meta.env.SMTP_USER || "",
        pass: import.meta.env.SMTP_PASSWORD || "",
      },
    });
  }

  try {
    const sent = await transporter.sendMail({
      from: `noreply@bayern.info`,
      to: `bayerncloud@bayern.info`,
      replyTo: email,
      subject: `${subject} - ${name}`,
      text: message,
      html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><p><strong>Nachricht:</strong></p><p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
    });

    console.log("Nachricht erfolgreich versendet!", sent);
    return new Response(
      JSON.stringify({
        message: "Nachricht erfolgreich versendet!"
      }),
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Email send error:", err);
    return new Response(
      JSON.stringify({
        message: `Nachricht senden fehlgeschlagen! ${err.message || ''}`
      }),
      { status: 500 }
    );
  }
};