import { REST_GET, REST_POST, REST_DELETE, REST_PATCH, REST_PUT, REST_OPTIONS } from '@payloadcms/next/routes'
import config from '@payload-config'
type Handler = ReturnType<typeof REST_GET>
function configured(handler:Handler):Handler {return (request,context)=>{if(!process.env.DATABASE_URL||!process.env.PAYLOAD_SECRET)return Promise.resolve(Response.json({error:'CMS não configurado.'},{status:503}));return handler(request,context)}}
export const GET=configured(REST_GET(config))
export const POST=configured(REST_POST(config))
export const DELETE=configured(REST_DELETE(config))
export const PATCH=configured(REST_PATCH(config))
export const PUT=configured(REST_PUT(config))
export const OPTIONS=configured(REST_OPTIONS(config))
