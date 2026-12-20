/**
 * Google Analytics (GA4), loaded from code instead of index.html so it never
 * runs on the citizen submission page. Rules:
 *  - If the visitor lands on the submission page, gtag.js is not loaded at all.
 *  - If gtag.js is already loaded and the visitor moves to the submission
 *    page, sending is switched off with GA's documented
 *    `window['ga-disable-<ID>'] = true` flag until they leave it.
 * The privacy policy (src/pages/PrivacyPage.tsx) states this behaviour.
 */
import { currentRoute, parseLocation, ROUTE_CHANGE, ROUTE_WILL_CHANGE } from './router'

const GA_ID = 'G-5PK8VTS383'
const disableKey = `ga-disable-${GA_ID}`

type GtagWindow = Window & {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  [key: string]: unknown
}

let loaded = false

function load() {
  const w = window as unknown as GtagWindow
  w.dataLayer = w.dataLayer || []
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments)
  }
  w.gtag('js', new Date())
  w.gtag('config', GA_ID)
  loaded = true
  // gtag.js is ~180 KB. Fetch it only after the page and fonts have loaded so it does
  // not compete with the page's own files on slow phone connections; the
  // calls above wait in dataLayer and are sent once it arrives.
  const inject = () => {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    document.head.appendChild(s)
  }
  // Web fonts are only requested once the page is laid out, which can be
  // after the load event: wait two frames so they are pending, then for
  // them (at most 4 s, so short visits are still counted).
  const afterFonts = () => {
    let done = false
    const once = () => {
      if (!done) (done = true), inject()
    }
    window.setTimeout(once, 4000)
    requestAnimationFrame(() => requestAnimationFrame(() => document.fonts?.ready.then(once)))
  }
  if (document.readyState === 'complete') afterFonts()
  else window.addEventListener('load', afterFonts, { once: true })
}

/** Call on every page change with whether analytics may run on that page. */
export function setAnalyticsAllowed(allowed: boolean) {
  const w = window as unknown as GtagWindow
  w[disableKey] = !allowed
  if (allowed && !loaded) load()
}

/**
 * Start analytics for the current page and keep the on/off state in sync on
 * navigation. These listeners are registered before gtag.js loads, so they
 * run before GA's own history listener and the flag is already set when GA
 * would record a page view for the submission page.
 */
export function initAnalytics() {
  // No analytics on pages with forms that collect personal information.
  const noAnalytics = new Set(['voice', 'join'])
  const sync = () => setAnalyticsAllowed(!noAnalytics.has(currentRoute().name))
  // Before the URL changes, so the flag is set before GA sees the new page.
  window.addEventListener(ROUTE_WILL_CHANGE, e => {
    const url = (e as CustomEvent<URL>).detail
    setAnalyticsAllowed(!noAnalytics.has(parseLocation(url.pathname, url.hash).name))
  })
  window.addEventListener(ROUTE_CHANGE, sync)
  window.addEventListener('popstate', sync)
  window.addEventListener('hashchange', sync)
  sync()
}

/**
 * Record a button or link click (e.g. the support page's CTAs). Does nothing
 * where analytics is off (form pages) or GA has not loaded.
 */
export function trackClick(cta: string, page: string) {
  const w = window as unknown as GtagWindow
  if (!loaded || w[disableKey] || !w.gtag) return
  w.gtag('event', 'cta_click', { cta, page })
}
