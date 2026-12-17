import { routeHref } from '../router'
import { voiceEnabled, volunteerEnabled } from '../data/features'
import { supportersAssociation } from '../data/site'
import { associationFormUrl, lineUrl } from '../data/social'
import { participation, participationHeading } from '../data/participation'
import { SectionHeading } from './ui'

/**
 * Three ways to take part (2026-12-17): 声を届ける / 活動に参加する /
 * 活動を応援する. They are different things and say so: sending a voice is
 * open to anyone and private; volunteering is helping the supporters'
 * association and does not make anyone a member; joining the association
 * and following LINE are two separate links.
 */
export default function TakePartSection() {
  const cards = [
    voiceEnabled && {
      key: 'voice',
      icon: <IconChat />,
      tag: 'どなたでも',
      title: participation.voice.title,
      text: participation.voice.text,
      notes: ['佐藤祥子が読みます', '参考にする場合は、個人が特定できる内容を除いて要約し、課題として紹介することがあります'],
      links: [{ href: routeHref({ name: 'voice' }), label: '意見を送る' }],
    },
    volunteerEnabled && {
      key: 'join',
      icon: <IconHands />,
      tag: supportersAssociation,
      title: participation.volunteer.title,
      text: `${supportersAssociation}では、${participation.volunteer.text}`,
      notes: [participation.volunteer.note, '登録しても、後援会への入会にはなりません'],
      links: [{ href: routeHref({ name: 'join' }), label: '一緒に活動する' }],
    },
    {
      key: 'support',
      icon: <IconHeart />,
      tag: supportersAssociation,
      title: participation.support.title,
      text: `${participation.support.association}${participation.support.line}`,
      notes: ['後援会への入会と、LINE公式の登録は別々の手続きです'],
      links: [
        { href: associationFormUrl, label: '後援会に入会する', external: true },
        { href: lineUrl, label: 'LINE公式に登録する', external: true, secondary: true },
      ],
    },
  ].filter(Boolean) as {
    key: string
    icon: JSX.Element
    tag: string
    title: string
    text: string
    notes: string[]
    links: { href: string; label: string; external?: boolean; secondary?: boolean }[]
  }[]

  return (
    <section id="take-part" className="take-part-band" aria-labelledby="take-part-h">
      <div className="container">
        <SectionHeading id="take-part-h" kicker="Take part" title={participationHeading} />
        <ul className={`take-part-grid take-part-grid--${cards.length}`}>
          {cards.map(card => (
            <li className="take-part-item" key={card.key}>
              <span className="take-part-item__icon" aria-hidden="true">
                {card.icon}
              </span>
              <p className="take-part-item__tag">{card.tag}</p>
              <h3 className="take-part-item__title">{card.title}</h3>
              <p className="take-part-item__text">{card.text}</p>
              <ul className="take-part-item__notes">
                {card.notes.map(n => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <div className="take-part-item__ctas">
                {card.links.map(l => (
                  <a
                    key={l.href}
                    href={l.href}
                    className={`btn ${l.secondary ? 'btn--secondary' : 'btn--primary'} take-part-item__cta`}
                    {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {l.label}
                    <span aria-hidden="true">→</span>
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function IconChat() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
      <path d="M8.5 11h7M8.5 14h4" />
    </svg>
  )
}

function IconHands() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="7.5" r="3" />
      <circle cx="17" cy="8.5" r="2.4" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M15 14.4c.6-.3 1.3-.4 2-.4 2.2 0 4 1.8 4 4v2" />
    </svg>
  )
}

function IconHeart() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
  )
}
