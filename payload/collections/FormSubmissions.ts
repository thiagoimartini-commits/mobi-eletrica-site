import type { CollectionConfig } from 'payload'
import { authenticated } from '../access'
import { sendFormNotification } from '@/lib/brevo/sendFormNotification'
export const FormSubmissions: CollectionConfig = {
  slug:'form-submissions',labels:{singular:'Contato',plural:'Contatos recebidos'},
  admin:{useAsTitle:'name',defaultColumns:['name','email','status','createdAt'],description:'Acompanhe os contatos do primeiro atendimento até a conclusão.'},
  access:{read:authenticated,create:authenticated,update:authenticated,delete:authenticated},
  fields:[
    {name:'formName',label:'Origem',type:'text',required:true},
    {name:'name',label:'Nome',type:'text',required:true},
    {name:'email',type:'email',required:true},
    {name:'phone',label:'Telefone',type:'text'},
    {name:'message',label:'Mensagem',type:'textarea'},
    {name:'status',label:'Etapa',type:'select',defaultValue:'new',required:true,options:[{label:'Novo',value:'new'},{label:'Em análise',value:'reviewing'},{label:'Contatado',value:'contacted'},{label:'Em andamento',value:'in-progress'},{label:'Convertido',value:'converted'},{label:'Encerrado',value:'closed'}]},
    {name:'notes',label:'Observações internas',type:'textarea'},
    {name:'consent',label:'Autorizou contato',type:'checkbox',required:true},
    {name:'notificationSent',label:'Notificação enviada',type:'checkbox',defaultValue:false,admin:{readOnly:true}},
  ],
  hooks:{afterChange:[async ({doc,operation,req})=>{
    if(operation!=='create')return
    try {
      const sent=await sendFormNotification(req,doc)
      if(sent)await req.payload.update({collection:'form-submissions',id:doc.id,data:{notificationSent:true},req})
    } catch { req.payload.logger.error('Lead saved; email notification could not be delivered.') }
  }]},
}
