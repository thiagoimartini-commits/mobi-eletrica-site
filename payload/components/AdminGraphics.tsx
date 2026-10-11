import s from './AdminGraphics.module.css'

const Symbol = ({ className }: { className: string }) => <svg viewBox="0 0 56 36" className={className} fill="none" aria-hidden="true"><path d="M23 11C12-3-3 15 8 25c7 6 13-1 20-9S40 3 48 9c12 10-2 28-14 15" stroke="currentColor" strokeWidth="2.5"/><path d="m32 2-14 18h11l-5 14L41 13H29l3-11Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/></svg>

export function AdminLogo() {
  return <span className={s.logo}><Symbol className={s.logo__symbol}/><span className={s.logo__word}>eleva<span>mobi</span></span></span>
}

export function AdminIcon() {
  return <Symbol className={s.icon}/>
}
