/**
 * Sends a form submission to the business.
 *
 * No backend is connected yet, so this only resolves. Replace the body with a
 * real request (Formspree, Netlify Forms, a CRM webhook) when an endpoint exists.
 */
export function submitLead(lead) {
  return Promise.resolve(lead)
}
