import { NextResponse } from 'next/server';
import { sendEmail, getSmtpConfig } from '@/lib/nodemailer';
import {
  getNewsletterAdminEmailHtml,
  getNewsletterCustomerEmailHtml,
  NewsletterData,
} from '@/lib/emailTemplates';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email }: NewsletterData = body;

    if (!email) {
      return NextResponse.json(
        { success: false, error: 'Email address is required.' },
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

    const subscriberData: NewsletterData = {
      email: email.trim().toLowerCase(),
    };

    const config = getSmtpConfig();

    // EMAIL A: Admin Notification (sent to info@zeenatkaun.ae)
    const adminHtml = getNewsletterAdminEmailHtml(subscriberData);
    const adminSubject = `New Newsletter Subscriber – ${subscriberData.email}`;

    let adminEmailSent = false;
    try {
      await sendEmail({
        to: config.recipient,
        subject: adminSubject,
        html: adminHtml,
        replyTo: subscriberData.email, // Allows admin to click "Reply" to reach subscriber directly
      });
      adminEmailSent = true;
    } catch (err: any) {
      console.error('[API Subscribe] Admin Notification Email Failed:', err?.message || err);
    }

    // EMAIL B: Subscriber Welcome Email (Optional based on ENABLE_CUSTOMER_AUTOREPLY)
    let customerEmailSent = false;
    if (config.enableCustomerAutoReply) {
      const customerHtml = getNewsletterCustomerEmailHtml(subscriberData);
      const customerSubject = `You're now subscribed – Zeenat Al Kaun MEP Updates`;

      try {
        await sendEmail({
          to: subscriberData.email,
          subject: customerSubject,
          html: customerHtml,
          replyTo: config.user, // Allows subscriber to reply directly to info@zeenatkaun.ae
        });
        customerEmailSent = true;
      } catch (err: any) {
        console.warn('[API Subscribe] Subscriber Welcome Email blocked/failed:', err?.message || err);
      }
    }

    if (!adminEmailSent) {
      return NextResponse.json(
        { success: false, error: 'Failed to process subscription via SMTP server.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Subscribed successfully!',
      details: { adminEmailSent, customerEmailSent },
    });
  } catch (error: any) {
    console.error('[API Subscribe Unexpected Error]:', error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || 'Failed to process subscription. Please try again.',
      },
      { status: 500 }
    );
  }
}
