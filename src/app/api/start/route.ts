import { NextResponse } from "next/server";
import { z } from "zod";
import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const schema = z.object({
  name: z.string().min(1).max(120),
  business: z.string().min(1).max(160),
  email: z.string().regex(emailRe, "Invalid email"),
  website: z.string().max(200).optional().default(""),
  services: z.array(z.string().max(80)).min(1).max(12),
  budget: z.string().max(60).optional().default(""),
  timeline: z.string().max(60).optional().default(""),
  about: z.string().min(5).max(4000),
  source: z.string().max(60).optional().default(""),
  _gotcha: z.string().max(200).optional().default(""),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed" },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot: a bot filled the hidden field. Accept silently, store nothing.
  if (data._gotcha) {
    return NextResponse.json({ ok: true });
  }

  const { _gotcha, ...clean } = data;
  void _gotcha;
  const submission = { ...clean, receivedAt: new Date().toISOString() };

  // 1) Always log, so it appears in server output / hosting logs.
  console.log("[start] New project enquiry:", JSON.stringify(submission));

  // 2) Best-effort local persistence. Works on a node server; silently skipped
  //    on read-only / serverless filesystems.
  try {
    const dir = path.join(process.cwd(), ".submissions");
    await fs.mkdir(dir, { recursive: true });
    await fs.appendFile(
      path.join(dir, "start.jsonl"),
      JSON.stringify(submission) + "\n",
      "utf8",
    );
  } catch {
    // ignore - persistence is optional
  }

  // 3) Optional email notification. To enable: `npm i resend`, set
  //    RESEND_API_KEY and START_NOTIFY_EMAIL in your environment, then
  //    uncomment the block below.
  //
  // try {
  //   if (process.env.RESEND_API_KEY && process.env.START_NOTIFY_EMAIL) {
  //     const { Resend } = await import("resend");
  //     const resend = new Resend(process.env.RESEND_API_KEY);
  //     await resend.emails.send({
  //       from: "Webstrakt <hello@webstrakt.com>",
  //       to: process.env.START_NOTIFY_EMAIL,
  //       subject: `New project enquiry: ${submission.business}`,
  //       text: JSON.stringify(submission, null, 2),
  //       replyTo: submission.email,
  //     });
  //   }
  // } catch {
  //   // ignore - the submission is already logged and stored
  // }

  return NextResponse.json({ ok: true });
}
