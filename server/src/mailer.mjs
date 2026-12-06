import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createMailer(config = {}) {
  const host = config.smtpHost || process.env.SMTP_HOST || '';
  const port = Number(config.smtpPort || process.env.SMTP_PORT || 587);
  const user = config.smtpUser || process.env.SMTP_USER || '';
  const pass = config.smtpPass || process.env.SMTP_PASS || '';
  const recipient =
    config.recipient || process.env.CONTACT_RECIPIENT_EMAIL || 'thozhotech@gmail.com';
  const fromAddress = config.from || process.env.SMTP_FROM || user || 'noreply@thozho.tech';

  const configured = Boolean(host && user && pass);
  const transporter = configured
    ? nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      })
    : null;

  return {
    isConfigured: () => configured,
    async sendInquiryNotification(inquiry) {
      if (!transporter) {
        return { status: 'skipped', reason: 'SMTP not configured' };
      }

      const subject = `[${inquiry.reference_code}] ${inquiry.project_type} — ${inquiry.name}`;
      const text = [
        `Reference: ${inquiry.reference_code}`,
        `Name: ${inquiry.name}`,
        `Email: ${inquiry.email}`,
        `Phone: ${inquiry.phone || 'N/A'}`,
        `Organization: ${inquiry.organization || 'N/A'}`,
        `Service: ${inquiry.project_type}`,
        `Stage: ${inquiry.stage}`,
        '',
        'Message:',
        inquiry.message,
      ].join('\n');

      const html = `
        <div style="font-family:Inter,Arial,sans-serif;max-width:600px;color:#0f172a;">
          <h2 style="color:#0062C3;margin-bottom:8px;">New Website Inquiry (${escapeHtml(inquiry.reference_code)})</h2>
          <table style="border-collapse:collapse;width:100%;margin:16px 0;font-size:14px;">
            <tr><td style="padding:6px 10px;font-weight:600;">Name</td><td style="padding:6px 10px;">${escapeHtml(inquiry.name)}</td></tr>
            <tr><td style="padding:6px 10px;font-weight:600;">Email</td><td style="padding:6px 10px;">${escapeHtml(inquiry.email)}</td></tr>
            <tr><td style="padding:6px 10px;font-weight:600;">Phone</td><td style="padding:6px 10px;">${escapeHtml(inquiry.phone || 'N/A')}</td></tr>
            <tr><td style="padding:6px 10px;font-weight:600;">Organization</td><td style="padding:6px 10px;">${escapeHtml(inquiry.organization || 'N/A')}</td></tr>
            <tr><td style="padding:6px 10px;font-weight:600;">Service</td><td style="padding:6px 10px;">${escapeHtml(inquiry.project_type)}</td></tr>
            <tr><td style="padding:6px 10px;font-weight:600;">Stage</td><td style="padding:6px 10px;">${escapeHtml(inquiry.stage)}</td></tr>
          </table>
          <div style="background:#f2f7fd;border:1px solid #d6e6f7;border-radius:8px;padding:12px;white-space:pre-wrap;font-size:14px;">${escapeHtml(inquiry.message)}</div>
        </div>
      `;

      try {
        await transporter.sendMail({
          from: `"Thozho Website" <${fromAddress}>`,
          to: recipient,
          replyTo: inquiry.email,
          subject,
          text,
          html,
        });
        return { status: 'sent' };
      } catch (err) {
        console.error('SMTP delivery error:', err?.message || err);
        return { status: 'failed' };
      }
    },
  };
}
