import type { GlobalConfig } from 'payload'
import { authenticated } from '../access'
export const SiteSettings: GlobalConfig = {
  slug:'site-settings',label:'Configurações do site',
  access:{read:authenticated,update:authenticated},
  admin:{description:'Informações oficiais da empresa. Mantenha contatos e redes sociais atualizados.'},
  fields:[
    {name:'siteName',label:'Nome da empresa',type:'text',defaultValue:'Eleva Mobi'},
    {name:'contactEmail',label:'Email de contato',type:'email'},
    {name:'phone',label:'Telefone',type:'text'},
    {name:'address',label:'Endereço completo',type:'textarea'},
    {name:'location',label:'Cidade e estado',type:'text',defaultValue:'Florianópolis · SC'},
    {name:'whatsapp',label:'Link oficial do WhatsApp',type:'text',defaultValue:'https://wa.me/message/EXZNVQIID2V2B1',validate:(value:string|null|undefined)=>!value || /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(value) || 'Use um link HTTPS oficial do WhatsApp.'},
    {name:'logo',label:'Logo',type:'upload',relationTo:'media'},
    {name:'social',label:'Redes sociais',type:'group',fields:[{name:'instagram',type:'text',defaultValue:'https://www.instagram.com/mobi.eletrica/',validate:(value:string|null|undefined)=>!value || /^https:\/\/(www\.)?instagram\.com\//.test(value) || 'Use um link HTTPS do Instagram.'},{name:'facebook',type:'text'},{name:'youtube',type:'text'}]},
  ],
}
