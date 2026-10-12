import v40Image from '@/public/images/v40-praia.jpg'
import v15Image from '@/public/images/v15-sport.jpg'
import n15Image from '@/public/images/n15.jpg'
export type SiteInfo = { name: string; instagram: string; whatsapp: string; location: string; address: string }
export const site: SiteInfo = {
  name: 'Eleva Mobi',
  instagram: 'https://www.instagram.com/mobi.eletrica/',
  whatsapp: 'https://wa.me/message/EXZNVQIID2V2B1',
  location: 'Florianópolis · SC',
  address: 'Av. Pref. Nelson Martins, 125\nCentro, Palhoça, SC, 88131-300',
}
export const products = [
  { id: 'v40', name: 'V40 PRO', category: 'Bikes', label: 'Presença em cada caminho', image: v40Image, alt: 'Bike elétrica V40 PRO preta fotografada pela Eleva Mobi à beira-mar', description: 'Design marcante, banco alongado e pneus largos. Uma nova maneira de viver o caminho.', details: ['Estilo urbano', 'Banco alongado', 'Pneus largos'], source: 'https://www.instagram.com/mobi.eletrica/p/DeJ81OWEYjT/' },
  { id: 'v15', name: 'V15 SPORT', category: 'Bikes', label: 'Sua rotina, mais leve', image: v15Image, alt: 'Mulher com uma bike V15 Sport da Eleva Mobi na orla de Florianópolis', description: 'Do compromisso ao passeio. A companhia para colocar mais movimento nos seus dias.', details: ['Mobilidade elétrica', 'Uso urbano', 'Design esportivo'], source: 'https://www.instagram.com/mobi.eletrica/reel/DduTyLgzpFM/' },
  { id: 'n15', name: 'N15', category: 'Scooters', label: 'Praticidade que acompanha', image: n15Image, alt: 'Scooter elétrica N15 branca e amarela da Eleva Mobi', description: 'Espaço para os pés, banco confortável e um visual que combina com a cidade.', details: ['Apoio para os pés', 'Banco com encosto', 'Estilo compacto'], source: 'https://www.instagram.com/mobi.eletrica/reel/DcTnGclBA3z/' },
] as const
