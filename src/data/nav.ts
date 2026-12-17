import { routeHref, type Route } from '../router'
import { issuesEnabled, voiceEnabled, volunteerEnabled } from './features'
import { policies } from './policy'

export type NavLink = {
  label: string
  href: string
  /** Routes on which this link is the current section (for aria-current). */
  match: Route['name'][]
  /** Extra links shown under this one in menus (the four policies). */
  sub?: { label: string; href: string; slug?: string }[]
}

export type NavItem = NavLink & { children?: NavLink[] }

/** "V2MOM・政策" menu: two main pages plus the supporting ones. */
export const policyMenu: NavLink[] = [
  { label: 'V2MOM（目指す未来）', href: routeHref({ name: 'vision' }), match: ['vision'] },
  {
    label: '4つの重点政策',
    href: routeHref({ name: 'policies' }),
    match: ['policies', 'policy'],
    sub: policies.map(p => ({
      label: `${p.number} ${p.name}`,
      href: routeHref({ name: 'policy', slug: p.slug }),
      slug: p.slug,
    })),
  },
  { label: '政策調査', href: routeHref({ name: 'research' }), match: ['research'] },
  { label: '数字で見る宇部', href: routeHref({ name: 'data' }), match: ['data'] },
  { label: '政策の変更履歴', href: routeHref({ name: 'changes' }), match: ['changes'] },
]

/** "活動" menu: past activities and upcoming events are separate pages. */
export const activityMenu: NavLink[] = [
  { label: 'これまでの活動', href: routeHref({ name: 'activity' }), match: ['activity', 'report'] },
  { label: 'イベント・活動予定', href: routeHref({ name: 'events' }), match: ['events', 'event'] },
]

/** Header order: ホーム｜私について｜V2MOM・政策｜活動｜市民の声, then the 参加する・応援する buttons */
export const mainNav: NavItem[] = [
  { label: 'ホーム', href: routeHref({ name: 'home', anchor: null }), match: ['home'] },
  { label: '私について', href: routeHref({ name: 'profile' }), match: ['profile'] },
  {
    label: 'V2MOM・政策',
    href: routeHref({ name: 'vision' }),
    match: ['vision', 'policies', 'policy', 'research', 'data', 'changes'],
    children: policyMenu,
  },
  {
    label: '活動',
    href: routeHref({ name: 'activity' }),
    match: ['activity', 'events', 'event', 'report'],
    children: activityMenu,
  },
  {
    label: '市民の声',
    // The public list is the hub; without it, the form is the only voice page.
    href: issuesEnabled ? routeHref({ name: 'issues' }) : routeHref({ name: 'voice' }),
    match: ['issues', 'issue', 'voice'],
  },
]

export type ParticipateOption = { label: string; href: string; match: Route['name'][] }

/**
 * Three ways to take part (2026-12-17): 声を届ける (#/voice), 活動に参加する
 * (#/join, volunteering) and 活動を応援する (#/support: association, donation,
 * SNS). Used by the footer; the header shows 参加する and 応援する as buttons.
 */
export const participateOptions: ParticipateOption[] = [
  ...(voiceEnabled ? [{ label: '自分の声を届ける', href: routeHref({ name: 'voice' }), match: ['voice'] as Route['name'][] }] : []),
  ...(volunteerEnabled ? [{ label: '活動に参加する', href: routeHref({ name: 'join' }), match: ['join'] as Route['name'][] }] : []),
  { label: '活動を応援する', href: routeHref({ name: 'support' }), match: ['support'] },
]

/** Header buttons: 参加する (outline) and 応援する (filled). */
export const headerActions = {
  join: volunteerEnabled ? { label: '参加する', href: routeHref({ name: 'join' }), match: ['join'] as Route['name'][] } : null,
  support: { label: '応援する', href: routeHref({ name: 'support' }), match: ['support'] as Route['name'][] },
}

export function isCurrent(link: Pick<NavLink, 'match'>, route: Route): boolean {
  return link.match.includes(route.name as Route['name'])
}
