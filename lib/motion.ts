// Shared timing between the opening curtain (Motion) and the hero entrance.
// First visit of the session plays the full logo intro; later loads only lift the curtain.
const KEY = 'mobi-intro'
export const introSeen = () => { try { return sessionStorage.getItem(KEY) === '1' } catch { return false } }
export const markIntroSeen = () => { try { sessionStorage.setItem(KEY, '1') } catch {} }
/** Seconds until the curtain starts lifting. */
export const introDelay = () => introSeen() ? .15 : 1.35
