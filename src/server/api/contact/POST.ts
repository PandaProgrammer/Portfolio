import type { Request, Response } from 'express';
import { sendEmail } from '@/server/email';
import { db } from '@/server/db/client';
import { contactMessages } from '@/server/db/schema';

export default async function handler(req: Request, res: Response) {
  const { name, email, subject, message } = req.body as {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
  };

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  // Save to database
  try {
    await db.insert(contactMessages).values({
      name: name.trim(),
      email: email.trim(),
      subject: subject?.trim() || null,
      message: message.trim(),
    });
  } catch (err) {
    console.error('contact.db_insert_failed', err);
    // Don't block the response — still try to send the email
  }

  const recipient = process.env.CONTACT_NOTIFICATION_EMAIL;
  if (!recipient) {
    console.error('contact.recipient_unset');
    return res.status(200).json({ ok: true }); // saved to DB at least
  }

  const subjectLine = subject?.trim()
    ? `[Kay's Portfolio] ${subject.trim()}`
    : `[Kay's Portfolio] New message from ${name.trim()}`;

  const html = `
    <h2 style="font-family:sans-serif;color:#8b2fc9;">New Contact Form Submission</h2>
    <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse;width:100%;max-width:600px;">
      <tr><td style="padding:8px 0;font-weight:bold;color:#555;width:100px;">Name</td><td style="padding:8px 0;">${escapeHtml(name.trim())}</td></tr>
      <tr><td style="padding:8px 0;font-weight:bold;color:#555;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(email.trim())}" style="color:#8b2fc9;">${escapeHtml(email.trim())}</a></td></tr>
      ${subject?.trim() ? `<tr><td style="padding:8px 0;font-weight:bold;color:#555;">Subject</td><td style="padding:8px 0;">${escapeHtml(subject.trim())}</td></tr>` : ''}
      <tr><td style="padding:8px 0;font-weight:bold;color:#555;vertical-align:top;">Message</td><td style="padding:8px 0;white-space:pre-wrap;">${escapeHtml(message.trim())}</td></tr>
    </table>
  `;

  const text = [
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    subject?.trim() ? `Subject: ${subject.trim()}` : '',
    `\nMessage:\n${message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    await sendEmail({
      fromName: "Kay's Portfolio",
      to: recipient,
      replyTo: email.trim(),
      subject: subjectLine,
      html,
      text,
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('contact.send_failed', err);
    return res.status(500).json({ error: "Couldn't send your message — please try again." });
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
