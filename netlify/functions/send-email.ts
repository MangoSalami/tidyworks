import type { Handler } from '@netlify/functions';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const handler: Handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { from_name, from_email, phone, service, message } = JSON.parse(event.body ?? '{}');

    if (!from_name || !from_email || !phone) {
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false, error: 'Missing required fields' }),
      };
    }

    await resend.emails.send({
      from:    'TidyWorks <onboarding@resend.dev>',
      to:      ['tidyworks@tidyworks.co.za'],
      replyTo: from_email,
      subject: `New Quote Request from ${from_name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2BA9B8; border-bottom: 2px solid #2BA9B8; padding-bottom: 8px;">
            New Quote Request
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr>
              <td style="padding: 8px; font-weight: bold; color: #555; width: 120px;">Name</td>
              <td style="padding: 8px; color: #333;">${from_name}</td>
            </tr>
            <tr style="background: #f9f9f9;">
              <td style="padding: 8px; font-weight: bold; color: #555;">Email</td>
              <td style="padding: 8px;">
                <a href="mailto:${from_email}" style="color: #2BA9B8;">${from_email}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; color: #555;">Phone</td>
              <td style="padding: 8px; color: #333;">
                <a href="tel:${phone}" style="color: #2BA9B8;">${phone}</a>
              </td>
            </tr>
            <tr style="background: #f9f9f9;">
              <td style="padding: 8px; font-weight: bold; color: #555;">Service</td>
              <td style="padding: 8px; color: #333;">${service || 'Not specified'}</td>
            </tr>
            <tr>
              <td style="padding: 8px; font-weight: bold; color: #555; vertical-align: top;">Message</td>
              <td style="padding: 8px; color: #333;">${message || 'No message provided'}</td>
            </tr>
          </table>
          <p style="margin-top: 24px; font-size: 12px; color: #999;">
            Sent via TidyWorks website contact form
          </p>
        </div>
      `,
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true }),
    };
  } catch (error) {
    console.error('Email send error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, error: 'Failed to send email' }),
    };
  }
};
