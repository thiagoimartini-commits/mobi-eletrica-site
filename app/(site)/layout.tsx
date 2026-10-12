import type { Metadata } from 'next'
import '@/styles/globals.css'
import { Intro } from '@/components/layout/Intro'
import { Motion } from '@/components/layout/Motion'
import { Smooth } from '@/components/layout/Smooth'
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3003'),
  title: { default: 'Eleva Mobi | Bikes e scooters elétricas em Florianópolis', template: '%s | Eleva Mobi' },
  description: 'Menos trânsito. Mais vida. Conheça as bikes e scooters elétricas da Eleva Mobi em Florianópolis. Economia, praticidade e liberdade para sua rotina.',
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Eleva Mobi', title: 'Menos trânsito. Mais vida. | Eleva Mobi', description: 'Seu próximo movimento começa aqui. Bikes e scooters elétricas em Florianópolis.', images: [{url:'/images/v40-praia.jpg',width:480,height:640,alt:'Bike elétrica da Eleva Mobi à beira-mar'}] },
  robots: process.env.NEXT_PUBLIC_SITE_URL?.startsWith('https://') ? {index:true,follow:true} : {index:false,follow:false},
}
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="pt-BR" data-theme="light"><body>
    <noscript><style>{'[data-intro]{display:none}'}</style></noscript>
    <Intro/>
    <Smooth/>
    <div id="smooth-wrapper"><div id="smooth-content">{children}</div></div>
    <Motion/>
  </body></html>
}
