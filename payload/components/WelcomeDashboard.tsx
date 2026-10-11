import s from './WelcomeDashboard.module.css'

// Inline icons (no icon dependency): stroke paths on a 24×24 grid
const icons = {
  posts: 'M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6',
  media: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9.5h.01',
  leads: 'M4 13l2-8h12l2 8M4 13v6h16v-6M4 13h5l1 2h4l1-2h5',
  alerts: 'M6 16V11a6 6 0 1 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0',
  settings: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M18 14a6 6 0 0 1 4 7',
}
const tools: { title: string; description: string; href: string; icon: keyof typeof icons }[] = [
  { title: 'Artigos', description: 'Escreva e publique novidades.', href: '/admin/collections/posts', icon: 'posts' },
  { title: 'Biblioteca de mídia', description: 'Gerencie as imagens do site no Vercel Blob.', href: '/admin/collections/media', icon: 'media' },
  { title: 'Contatos', description: 'Acompanhe o atendimento dos leads.', href: '/admin/collections/form-submissions', icon: 'leads' },
  { title: 'Alertas por email', description: 'Escolha quem recebe os novos contatos.', href: '/admin/collections/notification-recipients', icon: 'alerts' },
  { title: 'Configurações', description: 'Endereço, WhatsApp, Instagram e dados da empresa.', href: '/admin/globals/site-settings', icon: 'settings' },
  { title: 'Administradores', description: 'Gerencie quem acessa o painel.', href: '/admin/collections/users', icon: 'users' },
]

export function WelcomeDashboard() {
  return <section className={s.welcome}>
    <p className={s.welcome__eyebrow}>Painel Eleva Mobi</p>
    <h2 className={s.welcome__heading}>Menos planilha.<br/><span>Mais movimento.</span></h2>
    <p className={s.welcome__lead}>Tudo o que aparece no site começa aqui. Escolha uma área para continuar.</p>
    <div className={s.welcome__grid}>{tools.map(tool => <a key={tool.href} href={tool.href} className={s.card}>
      <span className={s.card__icon}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[tool.icon]}/></svg></span>
      <span className={s.card__title}>{tool.title}</span>
      <span className={s.card__desc}>{tool.description}</span>
      <span className={s.card__arrow} aria-hidden="true">→</span>
    </a>)}</div>
  </section>
}
