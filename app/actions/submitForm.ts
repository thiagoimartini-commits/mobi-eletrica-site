'use server'
export async function submitForm(formData:FormData) {
  const name=String(formData.get('name')||'').trim()
  const email=String(formData.get('email')||'').trim()
  const phone=String(formData.get('phone')||'').trim()
  const message=String(formData.get('message')||'').trim()
  if(name.length<2 || name.length>120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length>254 || phone.length>30 || message.length>3000 || formData.get('consent')!=='on')return {success:false,error:'Confira os dados e autorize o contato.'}
  if(!process.env.DATABASE_URL||!process.env.PAYLOAD_SECRET)return {success:false,error:'Use o WhatsApp oficial para falar com a equipe.'}
  try {
    const {getPayload}=await import('payload')
    const {default:config}=await import('@payload-config')
    const payload=await getPayload({config})
    await payload.create({collection:'form-submissions',data:{name,email,phone,message,consent:true,formName:'Contato do site',status:'new'}})
    return {success:true}
  } catch {return {success:false,error:'Não foi possível salvar seu contato. Tente novamente ou use o WhatsApp.'}}
}
