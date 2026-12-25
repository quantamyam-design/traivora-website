/**
 * Enquiry delivery helpers.
 * Zero-backend by default: builds a clean, prefilled WhatsApp / email payload
 * so no lead is lost. If VITE_FORM_ENDPOINT is configured, the form also POSTs
 * the same data to that endpoint.
 */

export type EnquiryPayload = {
  reference: string
  type: 'Ride booking' | 'Corporate proposal'
  fields: { label: string; value: string }[]
}

export function buildEnquiryText(payload: EnquiryPayload): string {
  return [
    `TRAIVORA ENQUIRY — ${payload.reference}`,
    `Type: ${payload.type}`,
    '',
    ...payload.fields
      .filter((f) => f.value.trim() !== '')
      .map((f) => `${f.label}: ${f.value.trim()}`),
    '',
    'Sent via traivora.in',
  ].join('\n')
}

export function whatsappUrl(text: string, number: string): string {
  const digits = number.replace(/[^0-9]/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

export function mailtoUrl(email: string, subject: string, body: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
