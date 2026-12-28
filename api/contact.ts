import type { VercelRequest, VercelResponse } from '@vercel/node';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitize(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, error: 'Method not allowed.' });
  }

  let body: ContactPayload = {};
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body ?? {});
  } catch {
    return res.status(400).json({ success: false, error: 'Invalid JSON request body.' });
  }

  // Honeypot spam trap — pretend success without delivering
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return res.status(200).json({ success: true, message: 'Thank you for reaching out!' });
  }

  const name = sanitize(body.name, 120);
  const email = sanitize(body.email, 180);
  const subject = sanitize(body.subject, 200);
  const message = sanitize(body.message, 4000);

  if (name.length < 2) {
    return res.status(400).json({ success: false, error: 'Please provide a valid name.' });
  }
  if (!EMAIL_REGEX.test(email)) {
    return res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
  }
  if (subject.length < 3) {
    return res.status(400).json({ success: false, error: 'Please include a short subject line.' });
  }
  if (message.length < 15) {
    return res.status(400).json({
      success: false,
      error: 'Please write a message of at least 15 characters.',
    });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || 'salimalsafa8@gmail.com';
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
  const resendKey = process.env.RESEND_API_KEY;

  // Option 1: Web3Forms (note: free Web3Forms plans block server-side proxies; prefer VITE_WEB3FORMS_ACCESS_KEY client-side)
  if (web3FormsKey) {
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: `[Portfolio] ${subject}`,
          from_name: name,
          replyto: email,
          email,
          message,
        }),
      });

      const rawText = await response.text();
      let data: { success?: boolean; message?: string } | null = null;
      try {
        data = JSON.parse(rawText);
      } catch {
        data = null;
      }

      if (response.ok && data?.success) {
        return res.status(200).json({
          success: true,
          message: 'Your message has been sent. I will get back to you soon.',
        });
      }
      return res.status(502).json({
        success: false,
        error:
          data?.message ||
          `Web3Forms blocked server-side delivery (HTTP ${response.status}). Rename your Vercel env variable to VITE_WEB3FORMS_ACCESS_KEY and redeploy so the form submits directly from the browser.`,
      });
    } catch {
      return res.status(502).json({
        success: false,
        error: 'Unable to reach the email delivery service right now.',
      });
    }
  }

  // Option 2: Resend API
  if (resendKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (response.ok) {
        return res.status(200).json({
          success: true,
          message: 'Your message has been sent. I will get back to you soon.',
        });
      }

      return res.status(502).json({
        success: false,
        error: 'Email delivery failed on the provider side. Please email me directly.',
      });
    } catch {
      return res.status(502).json({
        success: false,
        error: 'Unable to connect to the email provider right now.',
      });
    }
  }

  // Explicit 503 if neither email provider env var is configured
  return res.status(503).json({
    success: false,
    error:
      'Contact delivery is not configured yet. Add WEB3FORMS_ACCESS_KEY or RESEND_API_KEY in Vercel Environment Variables.',
  });
}
