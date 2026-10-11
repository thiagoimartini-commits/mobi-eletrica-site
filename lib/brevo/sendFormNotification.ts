import type { PayloadRequest } from 'payload'
function escapeHtml(value: string) { return value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]!)) }
export async function sendFormNotification(req: PayloadRequest, doc: { name: string; email: string; message?: string; phone?: string }) {
  if (!process.env.BREVO_API_KEY || !process.env.BREVO_SENDER_EMAIL) return false
  const recipients = await req.payload.find({ collection: 'notification-recipients', where: {active:{equals:true}}, pagination:false, depth:0, req })
  if (!recipients.docs.length) return false
  const htmlContent = `<h1>Novo contato pelo site da Eleva Mobi</h1><p><strong>Nome:</strong> ${escapeHtml(doc.name)}</p><p><strong>Email:</strong> ${escapeHtml(doc.email)}</p><p><strong>Telefone:</strong> ${escapeHtml(doc.phone || '')}</p><p>${escapeHtml(doc.message || '')}</p>`
  for (const recipient of recipients.docs) {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {method:'POST',headers:{'api-key':process.env.BREVO_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({sender:{name:process.env.BREVO_SENDER_NAME || 'Eleva Mobi',email:process.env.BREVO_SENDER_EMAIL},to:[{email:recipient.email,name:recipient.name}],replyTo:{email:doc.email,name:doc.name},subject:'Novo contato pelo site da Eleva Mobi',htmlContent}),signal:AbortSignal.timeout(10000)})
    if (!response.ok) throw new Error(`Brevo notification failed (${response.status})`)
  }
  return true
}
