import { appendFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { Injectable, Logger } from '@nestjs/common';
import { html, Mailer } from '@nestjs/mail';
import { CONTACT } from '../content/ui.js';
import type { Enquiry } from './enquiry.js';

/** Where enquiries are kept on the server: one JSON object per line. */
export const enquiriesFile = () => process.env.ENQUIRIES_FILE || join(process.cwd(), 'data', 'enquiries.jsonl');

/** Who receives enquiries by email. */
export const enquiryRecipient = () => process.env.ENQUIRY_TO || CONTACT.email.replace(/^mailto:/, '');

/**
 * Receives a valid enquiry: saves it first, so none is ever lost, then emails it
 * to the owner with the visitor as Reply-To. The email goes out in the background
 * (with the mailer's retries) so the visitor never waits on the mail server; a
 * failure is logged, and the enquiry is still in the file.
 */
@Injectable()
export class EnquiriesService {
  private readonly logger = new Logger('Enquiries');

  constructor(private readonly mailer: Mailer) {}

  async receive(e: Enquiry, lang: string): Promise<void> {
    const file = enquiriesFile();
    try {
      await mkdir(dirname(file), { recursive: true });
      await appendFile(file, JSON.stringify({ receivedAt: new Date().toISOString(), lang, ...e }) + '\n', 'utf8');
    } catch (err) {
      this.logger.error(`Could not save an enquiry to ${file}: ${String(err)}`);
    }
    this.logger.log(`New enquiry from ${e.name} <${e.email}>${e.organisation ? ` (${e.organisation})` : ''}`);
    void this.email(e).catch((err: unknown) => this.logger.error(`Could not email the enquiry from ${e.email}: ${String(err)}`));
  }

  private email(e: Enquiry) {
    const rows: [string, string][] = [
      ['Name', e.name],
      ['Email', e.email],
      ['Organisation', e.organisation],
      ['Service', e.service],
      ['Timeline', e.timeline],
      ['Budget', e.budget],
      ['Reference', e.reference],
    ];
    const filled = rows.filter(([, v]) => v);
    return this.mailer.send({
      to: enquiryRecipient(),
      replyTo: { name: e.name, address: e.email },
      subject: `New enquiry from ${e.name}${e.organisation ? ` (${e.organisation})` : ''}${e.service && e.service !== 'other' ? ` — ${e.service}` : ''}`,
      html: html`<h2 style="font-family:sans-serif">New project enquiry from ndibrainwebje.com</h2>
<table style="font-family:sans-serif;border-collapse:collapse">${filled.map(
        ([k, v]) => html`<tr><td style="padding:4px 16px 4px 0;color:#6e6e73">${k}</td><td style="padding:4px 0">${v}</td></tr>`,
      )}</table>
<h3 style="font-family:sans-serif">Project description</h3>
<p style="font-family:sans-serif;white-space:pre-wrap">${e.message}</p>
<p style="font-family:sans-serif;color:#6e6e73">Reply to this email to answer ${e.name} directly.</p>`,
    });
  }
}
