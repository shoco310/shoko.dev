import { useId } from 'react'
import { useRoute, type Route } from '../router'
import { useDisclosure } from '../lib/useDisclosure'
import { headerActions, isCurrent, mainNav, type NavItem } from '../data/nav'

/**
 * Site header: ホーム｜私について｜V2MOM・政策 ▾｜活動｜市民の声 and the
 * 「参加する」(outline) and 「応援する」(filled) buttons. On phones the five
 * items move into the menu, while both buttons stay visible next to it.
 */
export default function Header() {
  const route = useRoute()
  const menu = useDisclosure<HTMLDivElement>()

  return (
    <header className="site-header">
      <div className="site-header__bar">
        <a href={mainNav[0].href} className="site-header__logo">
          さとうしょうこ
        </a>

        <nav className="site-nav" aria-label="メインナビゲーション">
          <ul className="site-nav__list">
            {mainNav.map(item =>
              item.children ? (
                <NavDropdown key={item.label} item={item} route={route} />
              ) : (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="site-nav__link"
                    aria-current={isCurrent(item, route) ? 'page' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="site-header__actions">
          <HeaderActions route={route} />
          <div ref={menu.wrapperRef} className="site-header__menu">
            <button
              ref={menu.buttonRef}
              type="button"
              className={`site-header__hamburger${menu.open ? ' is-open' : ''}`}
              onClick={menu.toggle}
              aria-expanded={menu.open}
              aria-controls="mobile-menu"
              aria-label={menu.open ? 'メニューを閉じる' : 'メニューを開く'}
            >
              <span />
              <span />
              <span />
            </button>
            <div id="mobile-menu" className="mobile-nav" hidden={!menu.open}>
              <MobileNav route={route} onNavigate={() => menu.close()} />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

function NavDropdown({ item, route }: { item: NavItem; route: Route }) {
  const d = useDisclosure<HTMLLIElement>()
  const panelId = useId()
  const current = isCurrent(item, route)
  return (
    <li ref={d.wrapperRef} className="site-nav__dropdown">
      <button
        ref={d.buttonRef}
        type="button"
        className={`site-nav__link site-nav__toggle${current ? ' is-current' : ''}`}
        aria-expanded={d.open}
        aria-controls={panelId}
        onClick={d.toggle}
      >
        {item.label}
        <Chevron />
      </button>
      <div id={panelId} className="site-nav__panel" hidden={!d.open}>
        <ul>
          {item.children!.map(child => (
            <li key={child.href}>
              <a
                href={child.href}
                className="site-nav__panel-link"
                aria-current={child.match.includes(route.name) && !child.sub ? 'page' : undefined}
                onClick={() => d.close()}
              >
                {child.label}
              </a>
              {child.sub && (
                <ul className="site-nav__sub">
                  {child.sub.map(s => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        aria-current={route.name === 'policy' && route.slug === s.slug ? 'page' : undefined}
                        onClick={() => d.close()}
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

function HeaderActions({ route }: { route: Route }) {
  const { join, support } = headerActions
  return (
    <>
      {join && (
        <a href={join.href} className="btn header-cta header-cta--outline" aria-current={isCurrent(join, route) ? 'page' : undefined}>
          {join.label}
        </a>
      )}
      <a href={support.href} className="btn header-cta header-cta--fill" aria-current={isCurrent(support, route) ? 'page' : undefined}>
        {support.label}
      </a>
    </>
  )
}

function MobileNav({ route, onNavigate }: { route: Route; onNavigate: () => void }) {
  return (
    <nav aria-label="メニュー">
      <ul className="mobile-nav__list">
        {mainNav.map(item => (
          <li key={item.label}>
            {item.children ? (
              <>
                <p className="mobile-nav__group">{item.label}</p>
                <ul className="mobile-nav__children">
                  {item.children.map(child => (
                    <li key={child.href}>
                      <a
                        href={child.href}
                        className="mobile-nav__link mobile-nav__link--child"
                        aria-current={child.match.includes(route.name) && !child.sub ? 'page' : undefined}
                        onClick={onNavigate}
                      >
                        {child.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <a
                href={item.href}
                className="mobile-nav__link"
                aria-current={isCurrent(item, route) ? 'page' : undefined}
                onClick={onNavigate}
              >
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Chevron() {
  return (
    <svg className="chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
