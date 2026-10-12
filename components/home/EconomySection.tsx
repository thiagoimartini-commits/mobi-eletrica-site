import { Section } from '@/components/layout/Section'
import { Container } from '@/components/layout/Container'
import { Heading } from '@/components/ui/Heading'
import { Text } from '@/components/ui/Text'
import { Card } from '@/components/ui/Card'
import { Icon } from '@/components/ui/Icon'
import s from './EconomySection.module.css'

// Médias de referência — gasolina: ANP, Florianópolis, jul/2026 · energia: contas Celesc 2026 com impostos (~R$ 0,93/kWh)
const km = 20, days = 22, gas = 6.57, carKmL = 12, energy = 0.93, whKm = 20
const car = km * days / carKmL * gas
const electric = km * days * whKm / 1000 * energy
const brl = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 })

export function EconomySection() {
  return <Section id="economia" theme="dark" spacing="lg"><Container><div className={s.economy_home_layout}>
    <div className={s.economy_home_content} data-reveal>
      <Heading>Bom para o dia.<br/><span>Melhor para o bolso.</span></Heading>
      <Text size="lg">Pequenos trajetos, uma grande mudança no fim do mês. Veja quanto custa, em média, rodar {km} km por dia em Florianópolis.</Text>
      <div className={s.economy_home_note}><Icon name="battery"/><Text size="sm">Recarregar. Sair. Repetir.<br/>Uma rotina com novas possibilidades.</Text></div>
    </div>
    <Card className={s.economy_home_card} data-reveal>
      <Text size="sm">GASTO MÉDIO POR MÊS · {km} KM/DIA</Text>
      <div className={s.economy_home_bars}>
        <div className={s.economy_home_row}><div className={s.economy_home_row_head}><Text size="sm">Carro a gasolina</Text><strong data-count={Math.round(car)}>{brl(car)}</strong></div><span className={s.economy_home_bar}><span data-bar style={{ '--bar': 1 } as React.CSSProperties}/></span></div>
        <div className={s.economy_home_row} data-electric><div className={s.economy_home_row_head}><Text size="sm"><Icon name="bolt"/> Elétrica</Text><strong data-count={Math.round(electric)}>{brl(electric)}</strong></div><span className={s.economy_home_bar}><span data-bar style={{ '--bar': electric / car } as React.CSSProperties}/></span></div>
      </div>
      <div className={s.economy_home_savings}><Text size="sm">ECONOMIA MÉDIA EM UM ANO</Text><Heading as="h3" size="h2" data-count={Math.round((car - electric) * 12)}>{brl((car - electric) * 12)}</Heading></div>
      <Text size="sm" className={s.economy_home_assumptions}>Estimativa com {days} dias por mês, carro de {carKmL} km/l e elétrica com consumo de {whKm} Wh/km. Gasolina a R$ {gas.toLocaleString('pt-BR')}/l (média ANP em Florianópolis, jul/2026) e energia a R$ {energy.toLocaleString('pt-BR')}/kWh (média de contas Celesc 2026). Não inclui compra, manutenção, seguro ou estacionamento. O consumo real depende do modelo e do uso.</Text>
    </Card>
  </div></Container></Section>
}
