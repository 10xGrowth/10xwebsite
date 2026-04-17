import { NextResponse } from "next/server";
import { Resend } from "resend";
import { appConfig } from "@/config";

interface SendInviteBody {
  token: string;
  toEmail: string;
  toName?: string | null;
  personalNote?: string | null;
  inviterName: string;
}

export async function POST(request: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  try {
    const body = (await request.json()) as SendInviteBody;
    const { token, toEmail, toName, personalNote, inviterName } = body;

    if (!token || !toEmail) {
      return NextResponse.json({ error: "token and toEmail are required" }, { status: 400 });
    }

    const origin =
      request.headers.get("origin") ??
      request.headers.get("referer")?.replace(/\/$/, "") ??
      `https://${appConfig.domain}`;
    const link = `${origin}/invite/${token}`;

    const greeting = toName ? `Hi ${toName},` : "Hi,";
    const noteBlock = personalNote
      ? `<blockquote style="border-left:3px solid #e5e7eb;padding:8px 12px;color:#555;margin:16px 0;">${escapeHtml(personalNote)}</blockquote>`
      : "";

    await resend.emails.send({
      from: `${appConfig.name} <onboarding@resend.dev>`,
      to: toEmail,
      subject: `${inviterName} invited you to share your Changemaker story`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #333;">
          <h2>${greeting}</h2>
          <p><strong>${escapeHtml(inviterName)}</strong> thinks your story deserves to be heard on <strong>${appConfig.name}</strong>.</p>
          ${noteBlock}
          <p>
            <a href="${link}" style="display:inline-block;background:#16a34a;color:white;padding:10px 16px;border-radius:8px;text-decoration:none;">
              Accept invite
            </a>
          </p>
          <p style="font-size:12px;color:#888;">Or paste this link into your browser: ${link}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Invite email error:", error);
    const msg = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
