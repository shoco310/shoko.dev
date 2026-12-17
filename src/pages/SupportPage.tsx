import type { ReactNode } from 'react'
import PageLayout, { PageSection } from '../components/PageLayout'
import { IconLine, SocialIcon } from '../components/icons'
import { trackClick } from '../analytics'
import { voiceEnabled, volunteerEnabled } from '../data/features'
import { associationFormUrl, lineUrl, socialLinks, type SocialKey } from '../data/social'
import { donation, supportMembership, supportOthers, supportPage, supportShare } from '../data/support'
import { routeHref } from '../router'

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const
const track = (cta: string) => () => trackClick(cta, 'support')

/** SNS in the order the 指示書 lists them; links come from data/social.ts. */
const snsOrder: SocialKey[] = ['facebook', 'instagram', 'x', 'youtube', 'tiktok']
const sns = snsOrder.flatMap(key => socialLinks.filter(s => s.key === key))

/**
 * 「応援する」 (#/support): the page the leaflet's QR code opens. Joining the
 * association, donating (準備中 for now) and following/sharing. Volunteering
 * and sending a voice have their own pages and are linked at the bottom.
 * No personal information is collected here.
 */
export default function SupportPage() {
  return (
    <PageLayout en={supportPage.en} title={supportPage.title} lead={supportPage.message}>
      <section className="join-intro support-intro">
        {supportPage.lead.map(p => (
          <p key={p}>{p}</p>
        ))}
      </section>

      <PageSection title={supportMembership.title}>
        {supportMembership.body.map(p => (
          <p key={p}>{p}</p>
        ))}
        <p className="support-cta">
          <a href={associationFormUrl} {...ext} className="btn btn--primary btn--lg" onClick={track('association_form')}>
            {supportMembership.cta}
            <span className="visually-hidden">（入会フォーム・外部サイト）</span>
            <span aria-hidden="true">→</span>
          </a>
        </p>
      </PageSection>

      <PageSection title={donation.title}>
        <p>{donation.body}</p>
        {donation.status === 'preparing' ? (
          <div className="support-status" role="note">
            <p className="support-status__label">{donation.preparing.label}</p>
            <p>{donation.preparing.text}</p>
          </div>
        ) : (
          <DonationDetails />
        )}
      </PageSection>

      <PageSection title={supportShare.title}>
        {supportShare.body.map(p => (
          <p key={p}>{p}</p>
        ))}
        <ul className="support-sns" aria-label="SNS・LINE">
          <li>
            <a href={lineUrl} {...ext} className="support-sns__link" onClick={track('sns_line')}>
              <IconLine size={22} />
              LINE公式アカウント
              <span className="visually-hidden">（外部サイト）</span>
            </a>
          </li>
          {sns.map(s => (
            <li key={s.key}>
              <a href={s.href} {...ext} className="support-sns__link" onClick={track(`sns_${s.key}`)}>
                <SocialIcon name={s.key} size={22} />
                {s.label}
                <span className="visually-hidden">（外部サイト）</span>
              </a>
            </li>
          ))}
        </ul>
      </PageSection>

      {(volunteerEnabled || voiceEnabled) && (
        <PageSection title={supportOthers.title}>
          <ul className="support-others">
            {volunteerEnabled && (
              <li className="support-others__item">
                <h3 className="support-others__title">{supportOthers.join.title}</h3>
                <p>{supportOthers.join.text}</p>
                <a href={routeHref({ name: 'join' })} className="btn btn--secondary" onClick={track('to_join')}>
                  {supportOthers.join.cta}
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            )}
            {voiceEnabled && (
              <li className="support-others__item">
                <h3 className="support-others__title">{supportOthers.voice.title}</h3>
                <p>{supportOthers.voice.text}</p>
                <a href={routeHref({ name: 'voice' })} className="btn btn--secondary" onClick={track('to_voice')}>
                  {supportOthers.voice.cta}
                  <span aria-hidden="true">→</span>
                </a>
              </li>
            )}
          </ul>
        </PageSection>
      )}
    </PageLayout>
  )
}

/** Shown once donation.status is 'open'; each block appears only when filled in. */
function DonationDetails() {
  const list = (title: string, items?: string[]): ReactNode =>
    items?.length ? (
      <div className="support-donation__block">
        <h3 className="support-donation__title">{title}</h3>
        <ul>
          {items.map(i => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
    ) : null
  return (
    <div className="support-donation">
      {list('寄附金の活用目的', donation.purpose)}
      {list('寄附の受付方法', donation.methods)}
      {list('寄附に関する注意事項', donation.notes)}
      {list('寄附者情報の取り扱い', donation.privacy)}
      {donation.form && (
        <p className="support-cta">
          <a href={donation.form.href} {...ext} className="btn btn--primary btn--lg" onClick={track('donation_form')}>
            {donation.form.label}
            <span aria-hidden="true">→</span>
          </a>
        </p>
      )}
      {donation.faq?.length ? (
        <div className="support-donation__block">
          <h3 className="support-donation__title">よくある質問</h3>
          <dl className="info-list info-list--stacked">
            {donation.faq.map(f => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </div>
  )
}
