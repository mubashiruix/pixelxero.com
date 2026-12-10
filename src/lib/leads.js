// Every form on the site sends its submission to this inbox.
export const LEAD_EMAIL = 'mubashir6332@gmail.com'

// Stop waiting after this long, so the visitor sees the error message instead of a form that never finishes.
const SEND_TIMEOUT_MS = 15000

/**
 * Sends a form submission to the business inbox, together with the page the
 * visitor filled the form on (URL, path and title).
 *
 * Primary route: /api/lead, a Vercel serverless function that emails the lead
 * through Resend (needs RESEND_API_KEY set in Vercel).
 * Fallback: FormSubmit, used only if the primary route fails.
 *
 * Rejects when both routes fail, so the caller can keep the form open.
 */
export async function submitLead(lead) {
  const page = {
    page_url: window.location.href,
    page_path: window.location.pathname,
    page_title: document.title,
    submitted_at: new Date().toISOString(),
  }

  try {
    await postJson('/api/lead', { ...lead, ...page })
    return lead
  } catch (primaryError) {
    console.warn('Primary lead route failed, trying fallback', primaryError)
  }

  await postFormSubmit({ ...lead, ...page })
  return lead
}

async function fetchWithTimeout(url, options) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS)
  try {
    return await fetch(url, { ...options, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

async function postJson(url, data) {
  const response = await fetchWithTimeout(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || !result?.success) {
    throw new Error(`Lead route failed: ${result?.message || response.status}`)
  }
}

async function postFormSubmit(data) {
  const payload = {
    ...data,
    _subject: `New request from ${data.business || data.name || 'website visitor'} (${data.page_path})`,
    _template: 'table',
    _captcha: 'false',
    _replyto: data.email || undefined,
  }
  const body = new FormData()
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null) body.append(key, String(value))
  })

  const response = await fetchWithTimeout(`https://formsubmit.co/ajax/${LEAD_EMAIL}`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body,
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || !result || String(result.success) !== 'true') {
    throw new Error(`Lead submission failed: ${result?.message || response.status}`)
  }
}
