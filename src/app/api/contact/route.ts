import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations/contact";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site-config";

export const runtime = "nodejs";

// Shown to visitors when email delivery fails, so they can still reach you.
const FALLBACK_ERROR = `Sorry, the form couldn't send. Please mail ${siteConfig.email} or call/WhatsApp ${siteConfig.phone}.`;

// Very small in-memory rate limiter (per server instance). For production/serverless
// at scale, swap this for a durable store such as Upstash Redis.
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const json = await req.json();
    const parsed = contactSchema.safeParse(json);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? "Invalid submission.";
      return NextResponse.json({ success: false, error: firstError }, { status: 400 });
    }

    // Honeypot triggered — silently succeed so bots don't learn anything.
    if (parsed.data.company) {
      return NextResponse.json({ success: true });
    }

    const { name, email, subject, message } = parsed.data;

    // Persist the message. Non-fatal if the database isn't configured yet —
    // email delivery below is the primary path.
    if (process.env.DATABASE_URL) {
      try {
        await prisma.contactMessage.create({
          data: { name, email, subject, message, ip },
        });
      } catch (dbError) {
        console.error("Failed to persist contact message:", dbError);
      }
    }

    const toEmail = process.env.CONTACT_TO_EMAIL ?? siteConfig.contactInbox;

    // 1) Resend, if a key is configured. 2) FormSubmit as a no-key fallback.
    if (await sendWithResend({ toEmail, name, email, subject, message })) {
      return NextResponse.json({ success: true });
    }
    if (await sendWithFormSubmit({ toEmail, name, email, subject, message })) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ success: false, error: FALLBACK_ERROR }, { status: 502 });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { success: false, error: FALLBACK_ERROR },
      { status: 500 }
    );
  }
}

type Mail = { toEmail: string; name: string; email: string; subject: string; message: string };

async function sendWithResend({ toEmail, name, email, subject, message }: Mail) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;
  try {
    const resend = new Resend(apiKey);
    const fromEmail = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `New message from ${name} (${email})\n\n${message}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6;">
          <h2>New contact form submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error (falling back to FormSubmit):", error);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Resend failed (falling back to FormSubmit):", err);
    return false;
  }
}

// FormSubmit (formsubmit.co) needs no API key. The very first message triggers a one-time
// "Activate form" email to `toEmail`; once that link is clicked, messages are delivered.
async function sendWithFormSubmit({ toEmail, name, email, subject, message }: Mail) {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: siteConfig.url,
        Referer: `${siteConfig.url}/`,
      },
      body: JSON.stringify({
        name,
        email,
        subject,
        message,
        _subject: `[Portfolio] ${subject}`,
        _replyto: email,
        _template: "table",
        _captcha: "false",
      }),
    });
    const data = (await res.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
    const ok = res.ok && (data?.success === true || data?.success === "true");
    if (!ok) console.error("FormSubmit error:", res.status, data);
    return ok;
  } catch (err) {
    console.error("FormSubmit failed:", err);
    return false;
  }
}

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
