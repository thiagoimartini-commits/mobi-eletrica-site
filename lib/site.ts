import v40Image from '@/public/images/v40-praia.jpg'
import v15Image from '@/public/images/v15-sport.jpg'
import n15Image from '@/public/images/n15.jpg'
import x18Image from '@/public/images/models/x18-plus/01.jpg'
import x1Image from '@/public/images/models/x1/01.jpg'
import n77Image from '@/public/images/models/n77/01.jpg'
export type SiteInfo = { name: string; instagram: string; whatsapp: string; location: string; address: string }
export const site: SiteInfo = {
  name: 'Eleva Mobi',
  instagram: 'https://www.instagram.com/mobi.eletrica/',
  whatsapp: 'https://wa.me/message/EXZNVQIID2V2B1',
  location: 'Florianópolis · SC',
  address: 'Av. Pref. Nelson Martins, 125\nCentro, Palhoça, SC, 88131-300',
}
// fotos em public/images/models/<id>/NN.jpg, geradas a partir de public/images/ELEVA; a galeria não repete a foto de capa
const photos = (id: string, count: number) => Array.from({ length: count }, (_, i) => `/images/models/${id}/${String(i + 1).padStart(2, '0')}.jpg`)
export const products = [
  { id: 'v40', name: 'V40 PRO', category: 'Bikes', label: 'Presença em cada caminho', image: v40Image, alt: 'Bike elétrica V40 PRO preta fotografada pela Eleva Mobi à beira-mar', description: 'Design marcante, banco alongado e pneus largos. Uma nova maneira de viver o caminho.', details: ['Estilo urbano', 'Banco alongado', 'Pneus largos'], gallery: photos('v40', 9), source: 'https://www.instagram.com/mobi.eletrica/p/DeJ81OWEYjT/' },
  { id: 'v15', name: 'V15 SPORT', category: 'Bikes', label: 'Sua rotina, mais leve', image: v15Image, alt: 'Mulher com uma bike V15 Sport da Eleva Mobi na orla de Florianópolis', description: 'Do compromisso ao passeio. A companhia para colocar mais movimento nos seus dias.', details: ['Mobilidade elétrica', 'Uso urbano', 'Design esportivo'], gallery: photos('v15', 12), source: 'https://www.instagram.com/mobi.eletrica/reel/DduTyLgzpFM/' },
  { id: 'n15', name: 'N15', category: 'Scooters', label: 'Praticidade que acompanha', image: n15Image, alt: 'Scooter elétrica N15 branca e amarela da Eleva Mobi', description: 'Espaço para os pés, banco confortável e um visual que combina com a cidade.', details: ['Apoio para os pés', 'Banco com encosto', 'Estilo compacto'], gallery: [], source: 'https://www.instagram.com/mobi.eletrica/reel/DcTnGclBA3z/' },
  { id: 'x18-plus', name: 'X18 PLUS', category: 'Scooters', label: 'Presença por onde passa', image: x18Image, alt: 'Scooter elétrica X18 PLUS preta com banco marrom e baú, fotografada pela Eleva Mobi à beira-mar', description: 'Pneus largos, banco amplo e baú traseiro. Um visual robusto, pronto para a orla e para a cidade.', details: ['Pneus largos', 'Baú traseiro', 'Painel digital amplo'], gallery: photos('x18-plus', 38).slice(1), source: 'https://www.instagram.com/mobi.eletrica/' },
  { id: 'x1', name: 'X1', category: 'Scooters', label: 'O dia a dia, sem complicação', image: x1Image, alt: 'Scooter elétrica X1 preta e branca com cesta dianteira, em frente à loja da Eleva Mobi', description: 'Cesta na frente, banco duplo e lugar para os pés. Feita para as voltas do cotidiano.', details: ['Cesta dianteira', 'Banco duplo com encosto', 'Painel digital'], gallery: photos('x1', 21).slice(1), source: 'https://www.instagram.com/mobi.eletrica/' },
  { id: 'n77', name: 'N77', category: 'Scooters', label: 'Leve para ir e voltar', image: n77Image, alt: 'Scooter elétrica N77 grafite com cesta dianteira e encosto traseiro', description: 'Quadro baixo, cesta à frente e encosto atrás. Prática para subir, descer e seguir o caminho.', details: ['Quadro baixo', 'Cesta dianteira', 'Banco com encosto'], gallery: photos('n77', 15).slice(1), source: 'https://www.instagram.com/mobi.eletrica/' },
] as const
