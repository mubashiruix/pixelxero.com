// Every form on the site sends its submission to this inbox.
export const LEAD_EMAIL = 'mubashir6332@gmail.com'

// Stop waiting after this long, so the visitor sees the error message instead of a form that never finishes.
const SEND_TIMEOUT_MS = 15000

/**
 * Sends a form submission to the business inbox, together with the page the
 * visitor filled the form on (URL, path and title).
 *
 * Uses FormSubmit (https://formsubmit.co), which needs no API key. The first
 * submission sends a one-time activation email to LEAD_EMAIL; the inbox owner
 * must click that link once before later submissions are delivered.
 *
 * Rejects when the request fails, so the caller can keep the form open.
 */
export async function submitLead(lead) {
  const payload = {
    ...lead,
    _subject: `New request from ${lead.business || lead.name || 'website visitor'} (${window.location.pathname})`,
    _template: 'table',
    _captcha: 'false',
    _replyto: lead.email || undefined,
    page_url: window.location.href,
    page_path: window.location.pathname,
    page_title: document.title,
    submitted_at: new Date().toISOString(),
  }

  const body = new FormData()
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) body.append(key, String(value))
  })

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS)
  let response
  try {
    response = await fetch(`https://formsubmit.co/ajax/${LEAD_EMAIL}`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
      signal: controller.signal,
    })
  } finally {
    clearTimeout(timer)
  }

  let result = null
  try {
    result = await response.json()
  } catch {
    result = null
  }
  const accepted = response.ok && result && String(result.success) === 'true'
  if (!accepted) {
    throw new Error(`Lead submission failed: ${result?.message || response.status}`)
  }
  return lead
}
