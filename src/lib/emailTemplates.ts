/**
 * Clean Light-themed HTML Email Templates for Zeenat Al Kaun Technical Services LLC
 * Color Palette:
 * - Page Background: #f1f5f9 (Soft Light Slate)
 * - Card Background: #ffffff (Pure White)
 * - Accent: #f97316 (Orange)
 * - Text Primary: #0f172a (Dark Slate)
 * - Text Secondary: #334155 (Slate Body)
 * - Text Muted: #64748b (Slate Muted)
 * - Inner Box Bg: #f8fafc (Subtle Off-white)
 * - Border: #e2e8f0
 */

const LOGO_URL = process.env.NEXT_PUBLIC_LOGO_URL || 'https://zeenatkaun.ae/images/logo/logo.png';
const COMPANY_NAME = 'Zeenat Al Kaun Technical Services LLC';
const WEBSITE_URL = 'https://zeenatkaun.ae';
const COMPANY_PHONE = '+971 55 161 8580';
const COMPANY_EMAIL = 'info@zeenatkaun.ae';
const WHATSAPP_URL = 'https://wa.me/971551618580';
const ADDRESS = 'Office 903, Bay Square Business Bay, Dubai, UAE';

function getUAETimestamp(): string {
  try {
    return new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Dubai',
      dateStyle: 'full',
      timeStyle: 'short',
    }) + ' (GST / UAE Time)';
  } catch {
    return new Date().toISOString();
  }
}

// Common Email Header (Pure White Background + 3x Larger Logo)
function renderHeader(): string {
  return `
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #ffffff; padding: 32px 16px 20px 16px; text-align: center;">
      <tr>
        <td align="center">
          <a href="${WEBSITE_URL}" target="_blank" style="text-decoration: none; display: inline-block;">
            <img src="cid:company-logo" alt="${COMPANY_NAME}" style="height: 120px; max-width: 480px; width: auto; border: 0; display: block; margin: 0 auto; object-fit: contain;" />
          </a>
          <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #f97316; font-size: 12px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; margin-top: 14px;">
            MEP & Fire Safety Solutions • Dubai, UAE
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding-top: 20px;">
          <div style="height: 4px; background: linear-gradient(90deg, #f97316 0%, #fb923c 50%, #f97316 100%); width: 100%; rounded: 2px;"></div>
        </td>
      </tr>
    </table>
  `;
}

// Common Email Footer
function renderFooter(): string {
  return `
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8fafc; border-top: 1px solid #e2e8f0; padding: 28px 24px; text-align: center; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
      <tr>
        <td style="color: #475569; font-size: 12px; line-height: 1.7;">
          <strong style="color: #0f172a; font-size: 13px;">${COMPANY_NAME}</strong><br />
          Licensed Electromechanical & Fire Safety Engineering in Dubai<br />
          📍 ${ADDRESS}<br />
          📞 <a href="tel:+971551618580" style="color: #f97316; text-decoration: none; font-weight: 700;">${COMPANY_PHONE}</a> | ✉️ <a href="mailto:${COMPANY_EMAIL}" style="color: #f97316; text-decoration: none; font-weight: 700;">${COMPANY_EMAIL}</a><br />
          🌐 <a href="${WEBSITE_URL}" style="color: #f97316; text-decoration: none; font-weight: 700;" target="_blank">${WEBSITE_URL}</a>
        </td>
      </tr>
      <tr>
        <td style="color: #94a3b8; font-size: 11px; padding-top: 18px;">
          &copy; ${new Date().getFullYear()} ${COMPANY_NAME}. All rights reserved.
        </td>
      </tr>
    </table>
  `;
}

// ==========================================
// FORM 1: QUOTE REQUEST TEMPLATES
// ==========================================

export interface QuoteRequestData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message?: string;
}

/**
 * EMAIL 1A — Admin Notification Email
 */
export function getQuoteAdminEmailHtml(data: QuoteRequestData): string {
  const timestamp = getUAETimestamp();
  const scopeBlock = data.message && data.message.trim() ? `
    <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 18px; margin-top: 20px;">
      <div style="color: #ea580c; font-size: 12px; font-weight: 800; text-transform: uppercase; margin-bottom: 8px; letter-spacing: 0.5px;">Project / Scope Details</div>
      <div style="color: #1e293b; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(data.message)}</div>
    </div>
  ` : '';

  return `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8" /></head>
    <body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; padding: 24px 0;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border: 1px solid #cbd5e1; border-radius: 16px; overflow: hidden; max-width: 600px; width: 100%; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);">
              <tr><td>${renderHeader()}</td></tr>
              <tr>
                <td style="padding: 32px 28px;">
                  <div style="display: inline-block; background-color: #fff7ed; border: 1px solid #ffedd5; color: #ea580c; font-size: 11px; font-weight: 800; padding: 6px 14px; border-radius: 20px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 14px;">
                    ⚡ NEW QUOTE REQUEST
                  </div>
                  <h1 style="color: #0f172a; font-size: 24px; font-weight: 800; margin: 0 0 8px 0;">
                    New Quote Request Received
                  </h1>
                  <p style="color: #475569; font-size: 14px; margin: 0 0 24px 0;">
                    A new quote inquiry was submitted on <strong style="color: #ea580c;">${timestamp}</strong>.
                  </p>

                  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 20px;">
                    <tr>
                      <td style="padding-bottom: 14px; border-bottom: 1px solid #e2e8f0;">
                        <span style="color: #64748b; font-size: 12px; font-weight: 700; display: block; text-transform: uppercase; letter-spacing: 0.5px;">Full Name</span>
                        <strong style="color: #0f172a; font-size: 16px;">${escapeHtml(data.name)}</strong>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 14px 0; border-bottom: 1px solid #e2e8f0;">
                        <span style="color: #64748b; font-size: 12px; font-weight: 700; display: block; text-transform: uppercase; letter-spacing: 0.5px;">Phone / WhatsApp</span>
                        <a href="tel:${data.phone}" style="color: #0284c7; font-size: 16px; font-weight: 700; text-decoration: none;">${escapeHtml(data.phone)}</a>
                        <a href="https://wa.me/${cleanPhoneForWhatsApp(data.phone)}" style="margin-left: 12px; color: #16a34a; font-size: 13px; text-decoration: none; font-weight: 700; background-color: #dcfce7; padding: 4px 10px; border-radius: 6px;" target="_blank">💬 Open WhatsApp</a>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 14px 0; border-bottom: 1px solid #e2e8f0;">
                        <span style="color: #64748b; font-size: 12px; font-weight: 700; display: block; text-transform: uppercase; letter-spacing: 0.5px;">Email Address</span>
                        <a href="mailto:${data.email}" style="color: #ea580c; font-size: 16px; font-weight: 700; text-decoration: none;">${escapeHtml(data.email)}</a>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding-top: 14px;">
                        <span style="color: #64748b; font-size: 12px; font-weight: 700; display: block; text-transform: uppercase; letter-spacing: 0.5px;">Required Service</span>
                        <strong style="color: #ea580c; font-size: 16px;">${escapeHtml(data.service)}</strong>
                      </td>
                    </tr>
                  </table>

                  ${scopeBlock}

                  <div style="margin-top: 32px; text-align: center;">
                    <a href="mailto:${data.email}?subject=RE:%20Quote%20Request%20-%20Zeenat%20Al%20Kaun" style="display: inline-block; background-color: #f97316; color: #ffffff; font-weight: 800; font-size: 15px; padding: 15px 32px; border-radius: 10px; text-decoration: none; text-transform: uppercase; letter-spacing: 0.5px; box-shadow: 0 4px 14px rgba(249, 115, 22, 0.35);">
                      Reply to ${escapeHtml(data.name)} &rarr;
                    </a>
                  </div>
                </td>
              </tr>
              <tr><td>${renderFooter()}</td></tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

/**
 * EMAIL 1B — Customer Confirmation Email
 */
export function getQuoteCustomerEmailHtml(data: QuoteRequestData): string {
  const firstName = data.name.trim().split(' ')[0] || 'Valued Client';

  return `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8" /></head>
    <body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; padding: 24px 0;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border: 1px solid #cbd5e1; border-radius: 16px; overflow: hidden; max-width: 600px; width: 100%; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);">
              <tr><td>${renderHeader()}</td></tr>
              <tr>
                <td style="padding: 32px 28px;">
                  <h1 style="color: #0f172a; font-size: 26px; font-weight: 800; margin: 0 0 12px 0;">
                    Thank you, ${escapeHtml(firstName)}!
                  </h1>
                  <p style="color: #334155; font-size: 15px; line-height: 1.6; margin: 0 0 24px 0;">
                    We have successfully received your quote request for <strong style="color: #ea580c;">${escapeHtml(data.service)}</strong>. Our engineering team in Dubai is reviewing your specifications.
                  </p>

                  <!-- Submission Summary Card -->
                  <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-bottom: 24px;">
                    <div style="color: #ea580c; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 14px;">
                      📋 Request Summary
                    </div>
                    <table width="100%" cellpadding="0" cellspacing="0" style="font-size: 14px; color: #334155; line-height: 1.8;">
                      <tr>
                        <td width="35%" style="color: #64748b; font-weight: 600;">Full Name:</td>
                        <td style="color: #0f172a; font-weight: 700;">${escapeHtml(data.name)}</td>
                      </tr>
                      <tr>
                        <td style="color: #64748b; font-weight: 600;">Phone / WhatsApp:</td>
                        <td style="color: #0f172a; font-weight: 700;">${escapeHtml(data.phone)}</td>
                      </tr>
                      <tr>
                        <td style="color: #64748b; font-weight: 600;">Service Requested:</td>
                        <td style="color: #ea580c; font-weight: 800;">${escapeHtml(data.service)}</td>
                      </tr>
                      ${data.message ? `
                      <tr>
                        <td style="color: #64748b; font-weight: 600; vertical-align: top; padding-top: 4px;">Scope Notes:</td>
                        <td style="color: #0f172a; padding-top: 4px;">${escapeHtml(data.message)}</td>
                      </tr>` : ''}
                    </table>
                  </div>

                  <!-- What Happens Next Section -->
                  <div style="background-color: #fff7ed; border-left: 4px solid #f97316; border-radius: 6px; padding: 20px; margin-bottom: 28px;">
                    <h3 style="color: #9a3412; font-size: 16px; font-weight: 800; margin: 0 0 14px 0;">
                      What happens next?
                    </h3>
                    <table width="100%" cellpadding="0" cellspacing="0" style="font-size: 14px; color: #431407; line-height: 1.6;">
                      <tr>
                        <td width="28" style="vertical-align: top; font-size: 16px;">1️⃣</td>
                        <td style="padding-bottom: 12px;">
                          <strong style="color: #7c2d12;">Engineering Review (Within 2 Hours)</strong><br />
                          Our technical team evaluates your project requirements.
                        </td>
                      </tr>
                      <tr>
                        <td width="28" style="vertical-align: top; font-size: 16px;">2️⃣</td>
                        <td style="padding-bottom: 12px;">
                          <strong style="color: #7c2d12;">Technical Assessment / Site Visit</strong><br />
                          We will reach out via WhatsApp or phone to clarify details or schedule a site inspection.
                        </td>
                      </tr>
                      <tr>
                        <td width="28" style="vertical-align: top; font-size: 16px;">3️⃣</td>
                        <td style="padding-bottom: 0;">
                          <strong style="color: #7c2d12;">Customized Cost Estimate & Proposal</strong><br />
                          You will receive a formal commercial & technical quotation.
                        </td>
                      </tr>
                    </table>
                  </div>

                  <!-- Immediate Contact & CTA -->
                  <div style="text-align: center; margin-top: 24px;">
                    <p style="color: #64748b; font-size: 14px; margin-bottom: 16px;">
                      Need immediate emergency MEP assistance?
                    </p>
                    <a href="${WHATSAPP_URL}" target="_blank" style="display: inline-block; background-color: #16a34a; color: #ffffff; font-weight: 800; font-size: 15px; padding: 15px 32px; border-radius: 10px; text-decoration: none; text-transform: uppercase; letter-spacing: 0.5px; box-shadow: 0 4px 14px rgba(22, 163, 74, 0.35);">
                      💬 WhatsApp Us Now
                    </a>
                  </div>
                </td>
              </tr>
              <tr><td>${renderFooter()}</td></tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

// ==========================================
// FORM 2: NEWSLETTER TEMPLATES
// ==========================================

export interface NewsletterData {
  email: string;
}

/**
 * EMAIL 2A — Admin Notification for New Subscriber
 */
export function getNewsletterAdminEmailHtml(data: NewsletterData): string {
  const timestamp = getUAETimestamp();

  return `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8" /></head>
    <body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; padding: 24px 0;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border: 1px solid #cbd5e1; border-radius: 16px; overflow: hidden; max-width: 600px; width: 100%; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);">
              <tr><td>${renderHeader()}</td></tr>
              <tr>
                <td style="padding: 32px 28px;">
                  <div style="display: inline-block; background-color: #fff7ed; border: 1px solid #ffedd5; color: #ea580c; font-size: 11px; font-weight: 800; padding: 6px 14px; border-radius: 20px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 14px;">
                    📬 NEW NEWSLETTER SUBSCRIBER
                  </div>
                  <h1 style="color: #0f172a; font-size: 24px; font-weight: 800; margin: 0 0 16px 0;">
                    New Subscriber Alert
                  </h1>

                  <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px;">
                    <div style="color: #64748b; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px;">Subscriber Email</div>
                    <a href="mailto:${data.email}" style="color: #ea580c; font-size: 20px; font-weight: 800; text-decoration: none;">${escapeHtml(data.email)}</a>

                    <div style="margin-top: 16px; padding-top: 14px; border-top: 1px solid #e2e8f0; color: #64748b; font-size: 13px;">
                      Subscribed On: <strong style="color: #0f172a;">${timestamp}</strong>
                    </div>
                  </div>
                </td>
              </tr>
              <tr><td>${renderFooter()}</td></tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

/**
 * EMAIL 2B — Subscriber Welcome Email
 */
export function getNewsletterCustomerEmailHtml(data: NewsletterData): string {
  return `
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8" /></head>
    <body style="margin: 0; padding: 0; background-color: #f1f5f9; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f1f5f9; padding: 24px 0;">
        <tr>
          <td align="center">
            <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border: 1px solid #cbd5e1; border-radius: 16px; overflow: hidden; max-width: 600px; width: 100%; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);">
              <tr><td>${renderHeader()}</td></tr>
              <tr>
                <td style="padding: 32px 28px;">
                  <h1 style="color: #0f172a; font-size: 28px; font-weight: 800; margin: 0 0 12px 0; text-align: center;">
                    🎉 You're In!
                  </h1>
                  <p style="color: #334155; font-size: 15px; line-height: 1.6; text-align: center; margin: 0 0 28px 0;">
                    Thank you for subscribing to <strong style="color: #ea580c;">Zeenat Al Kaun Technical Services LLC</strong> updates.
                  </p>

                  <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; margin-bottom: 28px;">
                    <h3 style="color: #ea580c; font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 16px 0;">
                      What you can expect in your inbox:
                    </h3>
                    <table width="100%" cellpadding="0" cellspacing="0" style="font-size: 14px; color: #334155; line-height: 1.8;">
                      <tr>
                        <td width="32" style="vertical-align: top;">🛠️</td>
                        <td><strong style="color: #0f172a;">Expert MEP Tips</strong> — HVAC, plumbing & electrical maintenance best practices in Dubai.</td>
                      </tr>
                      <tr>
                        <td width="32" style="vertical-align: top; padding-top: 10px;">🔥</td>
                        <td style="padding-top: 10px;"><strong style="color: #0f172a;">Fire Safety Compliance</strong> — DCD standards, fire retardant material guidelines & safety rules.</td>
                      </tr>
                      <tr>
                        <td width="32" style="vertical-align: top; padding-top: 10px;">📢</td>
                        <td style="padding-top: 10px;"><strong style="color: #0f172a;">Company News & Innovations</strong> — Special service packages and project updates.</td>
                      </tr>
                    </table>
                  </div>

                  <p style="color: #64748b; font-size: 13px; text-align: center; margin: 0 0 16px 0;">
                    If you ever wish to stop receiving these updates, you can reply to this email with "Unsubscribe" anytime.
                  </p>
                </td>
              </tr>
              <tr><td>${renderFooter()}</td></tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
}

// Utility Helpers
function escapeHtml(str: string): string {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function cleanPhoneForWhatsApp(phone: string): string {
  return phone.replace(/[^0-9]/g, '');
}
