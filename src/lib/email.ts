import nodemailer from 'nodemailer'

interface EmailOptions {
  to: string
  subject: string
  html: string
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

export async function sendEmail({ to, subject, html }: EmailOptions): Promise<boolean> {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'AnisAuto <noreply@anisauto.fr>',
      to,
      subject,
      html,
    })
    return true
  } catch (error) {
    console.error('Email send error:', error)
    return false
  }
}

export function getLeadNotificationEmail(lead: {
  name: string
  email: string
  phone?: string | null
  message: string
  vehicleTitle?: string
  vehicleUrl?: string
}): { subject: string; html: string } {
  const subject = lead.vehicleTitle
    ? `Nouveau contact — ${lead.vehicleTitle}`
    : 'Nouveau contact — AnisAuto'

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #16a34a; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
    .content { background: #f8fafc; padding: 20px; border: 1px solid #e2e8f0; }
    .field { margin-bottom: 15px; }
    .label { font-weight: 600; color: #64748b; font-size: 12px; text-transform: uppercase; }
    .value { margin-top: 4px; }
    .vehicle-link { display: inline-block; background: #16a34a; color: white; padding: 10px 20px; text-decoration: none; border-radius: 6px; margin-top: 15px; }
    .footer { padding: 15px; text-align: center; color: #64748b; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1 style="margin: 0; font-size: 20px;">📩 Nouveau contact</h1>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">Nom</div>
        <div class="value">${lead.name}</div>
      </div>
      <div class="field">
        <div class="label">Email</div>
        <div class="value"><a href="mailto:${lead.email}">${lead.email}</a></div>
      </div>
      ${lead.phone ? `
      <div class="field">
        <div class="label">Téléphone</div>
        <div class="value"><a href="tel:${lead.phone}">${lead.phone}</a></div>
      </div>
      ` : ''}
      <div class="field">
        <div class="label">Message</div>
        <div class="value">${lead.message.replace(/\n/g, '<br>')}</div>
      </div>
      ${lead.vehicleTitle ? `
      <div class="field">
        <div class="label">Véhicule concerné</div>
        <div class="value">${lead.vehicleTitle}</div>
        ${lead.vehicleUrl ? `<a href="${lead.vehicleUrl}" class="vehicle-link">Voir l'annonce</a>` : ''}
      </div>
      ` : ''}
    </div>
    <div class="footer">
      Email envoyé par AnisAuto
    </div>
  </div>
</body>
</html>
  `

  return { subject, html }
}

