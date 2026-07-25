import { NextResponse } from 'next/server';
import { sendEmail, getSmtpConfig } from '@/lib/nodemailer';
import {
  getQuoteAdminEmailHtml,
  getQuoteCustomerEmailHtml,
  QuoteRequestData,
} from '@/lib/emailTemplates';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, email, service, message }: QuoteRequestData = body;

    // Basic Validation
    if (!name || !phone || !email || !service) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: Full Name, Phone, Email, and Service are required.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email address format.' },
        { status: 400 }
      );
    }

    const quoteData: QuoteRequestData = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      service: service.trim(),
      message: message ? message.trim() : '',
    };

    const config = getSmtpConfig();

    // EMAIL A: Admin Notification (sent to info@zeenatkaun.ae)
    const adminHtml = getQuoteAdminEmailHtml(quoteData);
    const adminSubject = `New Quote Request – ${quoteData.service} | ${quoteData.name}`;

    let adminEmailSent = false;
    try {
      await sendEmail({
        to: config.recipient,
        subject: adminSubject,
        html: adminHtml,
        replyTo: quoteData.email, // Allows admin to click "Reply" and email the client directly
      });
      adminEmailSent = true;
    } catch (err: any) {
      console.error('[API Send Quote] Admin Email Failed:', err?.message || err);
    }

    // EMAIL B: Customer Confirmation (Optional based on ENABLE_CUSTOMER_AUTOREPLY)
    let customerEmailSent = false;
    if (config.enableCustomerAutoReply) {
      const customerHtml = getQuoteCustomerEmailHtml(quoteData);
      const customerSubject = `We've Received Your Quote Request – Zeenat Al Kaun`;

      try {
        await sendEmail({
          to: quoteData.email,
          subject: customerSubject,
          html: customerHtml,
          replyTo: config.user, // Allows client to reply directly to info@zeenatkaun.ae
        });
        customerEmailSent = true;
      } catch (err: any) {
        console.warn('[API Send Quote] Customer Auto-Reply blocked/failed:', err?.message || err);
      }
    }

    if (!adminEmailSent) {
      return NextResponse.json(
        { success: false, error: 'Failed to send notification email. Please check SMTP credentials.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Quote request submitted successfully! Our engineering team will contact you shortly.',
      details: { adminEmailSent, customerEmailSent },
    });
  } catch (error: any) {
    console.error('[API Send Quote Unexpected Error]:', error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || 'Failed to send quote request. Please try again or contact us directly.',
      },
      { status: 500 }
    );
  }
}
