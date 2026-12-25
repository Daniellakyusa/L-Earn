const express = require('express');
const cors    = require('cors');
const path    = require('path');
const { Resend } = require('resend');

// Load server/.env when it exists (needs Node 20.12 or later)
try { process.loadEnvFile(path.join(__dirname, '.env')); } catch { /* no .env file */ }

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// Serve the front-end from the parent folder, but not the code and tooling next to it
app.use(['/server', '/tools', '/node_modules', '/package.json', '/package-lock.json'],
  (req, res) => res.sendStatus(404));
app.use(express.static(path.join(__dirname, '..')));

// ── Resend client ───────────────────────────────────────────
// Set your Resend API key in server/.env: RESEND_API_KEY=re_xxxx
// Without a key the site still runs, and the contact form offers email and WhatsApp instead.
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// ── Contact endpoint ────────────────────────────────────────
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!resend) {
    return res.status(503).json({ success: false, error: 'Email is not configured on this server.' });
  }

  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'name, email and message are required.' });
  }
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) {
    return res.status(400).json({ success: false, error: 'Invalid email address.' });
  }

  try {
    // Resend reports API errors in the result instead of throwing
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev',           // Resend sandbox sender
      to:   ['infoslearn26@gmail.com'],          // Primary inbox
      reply_to: email,                           // So you can reply directly to the sender
      subject: subject
        ? `L-Earn Contact — ${subject}`
        : `L-Earn Contact — Message from ${name}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;border:1px solid #ddd;border-radius:8px;overflow:hidden;">
          <div style="background:#0D1B2A;padding:24px;text-align:center;">
            <h1 style="color:#D4AF37;margin:0;font-size:1.6rem;letter-spacing:2px;">L-EARN</h1>
            <p style="color:rgba(255,255,255,0.65);margin:6px 0 0;font-size:0.85rem;">New contact form submission</p>
          </div>
          <div style="padding:28px;background:#ffffff;">
            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eee;color:#555;width:110px;font-weight:bold;">Name</td>
                <td style="padding:10px 0;border-bottom:1px solid #eee;color:#0D1B2A;">${escHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eee;color:#555;font-weight:bold;">Email</td>
                <td style="padding:10px 0;border-bottom:1px solid #eee;"><a href="mailto:${escHtml(email)}" style="color:#1A73E8;">${escHtml(email)}</a></td>
              </tr>
              <tr>
                <td style="padding:10px 0;border-bottom:1px solid #eee;color:#555;font-weight:bold;">Subject</td>
                <td style="padding:10px 0;border-bottom:1px solid #eee;color:#0D1B2A;">${escHtml(subject || '—')}</td>
              </tr>
              <tr>
                <td style="padding:10px 0;vertical-align:top;color:#555;font-weight:bold;">Message</td>
                <td style="padding:10px 0;color:#0D1B2A;line-height:1.7;">${escHtml(message).replace(/\n/g, '<br>')}</td>
              </tr>
            </table>
          </div>
          <div style="background:#f9f9f9;padding:16px;text-align:center;font-size:0.8rem;color:#aaa;">
            Sent via L-Earn website contact form · ${new Date().toUTCString()}
          </div>
        </div>`,
    });

    if (error) throw new Error(error.message);

    console.log('Email sent:', data.id);
    res.status(200).json({ success: true, id: data.id });

  } catch (err) {
    console.error('Resend error:', err);
    res.status(500).json({ success: false, error: err.message || 'Failed to send email.' });
  }
});

// ── Fallback: serve index.html for any unknown route ────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// ── Start ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✅  L-Earn server running at: http://localhost:${PORT}\n`);
});

// ── Helpers ──────────────────────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
