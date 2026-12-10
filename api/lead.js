// Vercel serverless function: receives lead forms from the site and emails them
// through Resend. Configure these environment variables in Vercel:
//   RESEND_API_KEY  (required) API key from resend.com
//   LEAD_TO         (optional) inbox that receives leads, defaults to mubashir6332@gmail.com
//   LEAD_FROM       (optional) verified sender, e.g. "PixelXero <leads@yourdomain.com>"

const DEFAULT_TO = 'mubashir6332@gmail.com'
const DEFAULT_FROM = 'PixelXero <onboarding@resend.dev>'
const FIELD_LIMIT = 2000

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const clean = (value) => (typeof value === 'string' ? value.slice(0, FIELD_LIMIT).trim() : '')

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ success: false, message: 'Method not allowed' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return res.status(500).json({ success: false, message: 'Lead email is not configured' })
  }

  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body || {}
  const fields = {
    name: clean(body.name),
    business: clean(body.business),
    website: clean(body.website),
    phone: clean(body.phone),
    email: clean(body.email),
    need: clean(body.need),
    details: clean(body.details),
    industry: clean(body.industry),
    page_url: clean(body.page_url),
    page_path: clean(body.page_path),
    page_title: clean(body.page_title),
    submitted_at: clean(body.submitted_at),
  }

  if (!fields.name || !fields.email) {
    return res.status(400).json({ success: false, message: 'Name and email are required' })
  }

  const rows = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([key, value]) => `<tr><td style="padding:6px 12px 6px 0;color:#5a6378;vertical-align:top">${escapeHtml(key)}</td><td style="padding:6px 0;color:#0b1430">${escapeHtml(value)}</td></tr>`)
    .join('')

  const subject = `New request from ${fields.business || fields.name} (${fields.page_path || '/'})`

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.LEAD_FROM || DEFAULT_FROM,
        to: [process.env.LEAD_TO || DEFAULT_TO],
        reply_to: fields.email,
        subject,
        html: `<table style="font-family:Arial,sans-serif;font-size:14px">${rows}</table>`,
      }),
    })
    if (!response.ok) {
      const detail = await response.text().catch(() => '')
      console.error('Resend error', response.status, detail)
      return res.status(502).json({ success: false, message: 'Email provider rejected the lead' })
    }
    return res.status(200).json({ success: true })
  } catch (error) {
    console.error('Lead email failed', error)
    return res.status(502).json({ success: false, message: 'Could not reach email provider' })
  }
}

function safeParse(text) {
  try {
    return JSON.parse(text)
  } catch {
    return {}
  }
}
