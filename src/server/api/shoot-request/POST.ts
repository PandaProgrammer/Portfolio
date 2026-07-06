import type { Request, Response } from 'express';
import { sendEmail } from '@/server/email';
import { db } from '@/server/db/client';
import { shootRequests } from '@/server/db/schema';

const VALID_SHOOT_TYPES = ['portrait', 'family', 'pets', 'headshots', 'event', 'other'] as const;
type ShootType = typeof VALID_SHOOT_TYPES[number];

export default async function handler(req: Request, res: Response) {
  const { name, email, phone, shootType, preferredDate, preferredTime, location, notes } =
    req.body as {
      name?: string;
      email?: string;
      phone?: string;
      shootType?: string;
      preferredDate?: string;
      preferredTime?: string;
      location?: string;
      notes?: string;
    };

  if (!name?.trim() || !email?.trim() || !shootType) {
    return res.status(400).json({ error: 'Name, email, and shoot type are required.' });
  }

  if (!VALID_SHOOT_TYPES.includes(shootType as ShootType)) {
    return res.status(400).json({ error: 'Invalid shoot type.' });
  }

  // Save to database
  try {
    await db.insert(shootRequests).values({
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim() || null,
      shootType: shootType as ShootType,
      preferredDate: preferredDate?.trim() || null,
      preferredTime: preferredTime?.trim() || null,
      location: location?.trim() || null,
      notes: notes?.trim() || null,
      status: 'new',
    });
  } catch (err) {
    console.error('shoot_request.db_insert_failed', err);
    return res.status(500).json({ error: 'Failed to save your request — please try again.' });
  }

  // Send notification email if configured
  const recipient = process.env.CONTACT_NOTIFICATION_EMAIL;
  if (recipient) {
    const shootTypeLabel: Record<ShootType, string> = {
      portrait: 'Portrait',
      family: 'Family',
      pets: 'Pets',
      headshots: 'Headshots',
      event: 'Event',
      other: 'Other',
    };

    const html = `
      <h2 style="font-family:sans-serif;color:#8b2fc9;">New Photo Shoot Request 📸</h2>
      <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse;width:100%;max-width:600px;">
        <tr><td style="padding:8px 0;font-weight:bold;color:#555;width:130px;">Name</td><td style="padding:8px 0;">${escapeHtml(name.trim())}</td></tr>
        <tr><td style="padding:8px 0;font-weight:bold;color:#555;">Email</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(email.trim())}" style="color:#8b2fc9;">${escapeHtml(email.trim())}</a></td></tr>
        ${phone?.trim() ? `<tr><td style="padding:8px 0;font-weight:bold;color:#555;">Phone</td><td style="padding:8px 0;">${escapeHtml(phone.trim())}</td></tr>` : ''}
        <tr><td style="padding:8px 0;font-weight:bold;color:#555;">Shoot Type</td><td style="padding:8px 0;">${shootTypeLabel[shootType as ShootType]}</td></tr>
        ${preferredDate?.trim() ? `<tr><td style="padding:8px 0;font-weight:bold;color:#555;">Preferred Date</td><td style="padding:8px 0;">${escapeHtml(preferredDate.trim())}</td></tr>` : ''}
        ${preferredTime?.trim() ? `<tr><td style="padding:8px 0;font-weight:bold;color:#555;">Preferred Time</td><td style="padding:8px 0;">${escapeHtml(preferredTime.trim())}</td></tr>` : ''}
        ${location?.trim() ? `<tr><td style="padding:8px 0;font-weight:bold;color:#555;">Location</td><td style="padding:8px 0;">${escapeHtml(location.trim())}</td></tr>` : ''}
        ${notes?.trim() ? `<tr><td style="padding:8px 0;font-weight:bold;color:#555;vertical-align:top;">Notes</td><td style="padding:8px 0;white-space:pre-wrap;">${escapeHtml(notes.trim())}</td></tr>` : ''}
      </table>
    `;

    try {
      await sendEmail({
        fromName: "Kay's Portfolio",
        to: recipient,
        replyTo: email.trim(),
        subject: `[Kay's Portfolio] New Shoot Request — ${shootTypeLabel[shootType as ShootType]} from ${name.trim()}`,
        html,
        text: `New shoot request from ${name.trim()} (${email.trim()})\nType: ${shootTypeLabel[shootType as ShootType]}\n${preferredDate ? `Date: ${preferredDate}\n` : ''}${preferredTime ? `Time: ${preferredTime}\n` : ''}${location ? `Location: ${location}\n` : ''}${notes ? `\nNotes:\n${notes}` : ''}`,
      });
    } catch (err) {
      console.error('shoot_request.email_failed', err);
      // Don't fail the response — it's already saved to DB
    }
  }

  return res.status(201).json({ ok: true });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
