import s from './Intro.module.css'

// Opening curtain. Animated by Motion; hidden by CSS for reduced motion and by <noscript> without JS.
export function Intro() {
  return <div className={s.intro} data-theme="dark" data-intro aria-hidden="true">
    <div className={s.intro_mark}>
      <svg viewBox="0 0 56 36" fill="none" className={s.intro_symbol}><path data-intro-path d="M23 11C12-3-3 15 8 25c7 6 13-1 20-9S40 3 48 9c12 10-2 28-14 15" stroke="currentColor" strokeWidth="2"/><path data-intro-path d="m32 2-14 18h11l-5 14L41 13H29l3-11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
      <span className={s.intro_word} data-intro-word>eleva<span>mobi</span></span>
    </div>
  </div>
}
