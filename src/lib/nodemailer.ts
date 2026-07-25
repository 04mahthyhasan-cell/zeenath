import nodemailer from 'nodemailer';
import path from 'path';
import fs from 'fs';

export function getSmtpConfig() {
  const host = process.env.SMTP_HOST || 'smtp.hostinger.com';
  const port = parseInt(process.env.SMTP_PORT || '465', 10);
  const user = process.env.SMTP_USER || 'info@zeenatkaun.ae';
  const pass = process.env.SMTP_PASS || 'Infomail2@zeenat';
  const recipient = process.env.RECIPIENT_EMAIL || 'info@zeenatkaun.ae';
  const enableCustomerAutoReply = process.env.ENABLE_CUSTOMER_AUTOREPLY !== 'false';
  const rawFrom = process.env.SMTP_FROM || '';

  let senderName = 'ZEENAT AL KAUN ELECTRO MECHANICAL L.L.C';

  if (rawFrom) {
    const match = rawFrom.match(/^(?:"?([^"<]+)"?\s*)?<?([^>]+)>?$/);
    if (match && match[1]) {
      senderName = match[1].trim();
    }
  }

  return {
    host,
    port,
    user,
    pass,
    recipient,
    enableCustomerAutoReply,
    from: {
      name: senderName,
      address: user, // ALWAYS use authenticated user email as From address for Hostinger SMTP compliance
    },
  };
}

export function createTransporter() {
  const { host, port, user, pass } = getSmtpConfig();

  if (!user || !pass) {
    console.warn('[Nodemailer] Warning: SMTP_USER or SMTP_PASS is missing in environment variables.');
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465, // true for 465 (SSL encryption)
    auth: {
      user,
      pass,
    },
    tls: {
      rejectUnauthorized: false,
    },
  });
}

export interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendEmail({ to, subject, html, replyTo }: SendEmailParams) {
  const config = getSmtpConfig();
  const transporter = createTransporter();

  // Attach logo inline via CID so email clients render it cleanly without broken image placeholders
  const logoPath = path.join(process.cwd(), 'public', 'images', 'logo', 'logo.png');
  const attachments: any[] = [];

  if (fs.existsSync(logoPath)) {
    attachments.push({
      filename: 'logo.png',
      path: logoPath,
      cid: 'company-logo', // matches <img src="cid:company-logo" /> in email HTML
    });
  }

  const mailOptions: nodemailer.SendMailOptions = {
    from: config.from,
    to,
    subject,
    html,
    replyTo: replyTo || config.user,
    attachments,
  };

  console.log(`[Nodemailer] Attempting to send email to "${to}" from "${config.from.name} <${config.from.address}>"...`);
  const info = await transporter.sendMail(mailOptions);
  console.log(`[Nodemailer] Email successfully sent to "${to}". MessageID: ${info.messageId}`);
  return info;
}
