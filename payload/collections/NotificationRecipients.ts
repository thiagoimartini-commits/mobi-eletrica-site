import type { CollectionConfig } from 'payload'
import { authenticated } from '../access'
export const NotificationRecipients: CollectionConfig = {
  slug:'notification-recipients', labels:{singular:'Destinatário',plural:'Destinatários de alertas'},
  admin:{useAsTitle:'email',description:'Quem recebe um email quando um novo contato chega. Desative para pausar os alertas.'},
  access:{read:authenticated,create:authenticated,update:authenticated,delete:authenticated},
  fields:[{name:'name',label:'Nome',type:'text',required:true},{name:'email',type:'email',required:true,unique:true},{name:'active',label:'Receber notificações',type:'checkbox',defaultValue:true}],
}
