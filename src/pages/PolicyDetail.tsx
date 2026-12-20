import type { MouseEvent, ReactNode } from 'react'
import { policies, policyDefinitionUpdated, policyUpdateNote, policyVersion, themesNote, type Policy } from '../data/policy'
import { fieldIndicators } from '../data/v2mom'
import { SourceList } from '../components/SourceList'
import DataCard from '../components/DataCard'
import { routeHref } from '../router'
import { PolicyIssues } from '../components/PolicyIssues'
import { ResearchStatusList } from '../components/ResearchStatus'
import { Breadcrumb } from '../components/ui'
import { IconLine } from '../components/icons'
import { issuesEnabled } from '../data/features'
import { researchAsOf, researchGroups } from '../data/research'
import { associationFormUrl, lineUrl } from '../data/social'
import { formatJaDate, jumpTo } from '../lib/inPage'
import { researchHref } from './ResearchPage'


/**
 * One policy, in seven blocks shared by all four pages (指示書 2026-12-20 統合版):
 * 目指す状態 / 具体的な施策 / なぜ私が取り組むのか / 調査・検討中のテーマ (closed by
 * default) / 現状と課題 / 根拠となるデータや資料 / 調査・検討状況, then a link to
 * the full change history (/changes). The text itself comes unchanged from
 * src/data/policy.ts; only the order and block headings are shared.
 */
export default function PolicyDetail({ policy }: { policy: Policy }) {
  const others = policies.filter(p => p.slug !== policy.slug)
  // 調査・検討中のテーマ shown on the site: themes merged into another one stay
  // in the data as the research record but are not listed (or counted) here.
  const themes = policy.initiatives.filter(t => !t.mergedInto)
  const hasVoice = !!policy.voice && policy.voice.length > 0
  const hasData = !!policy.dataPoints && policy.dataPoints.length > 0
  const hasEvidence =
    !!policy.issuesEvidence &&
    (policy.issuesEvidence.confirmed.length > 0 ||
      policy.issuesEvidence.considerations.length > 0 ||
      policy.issuesEvidence.analysisGaps.length > 0)
  const hasResearch = researchGroups.some(g => g.policySlug === policy.slug)
  const indicator = fieldIndicators.find(f => f.slug === policy.slug)

  const blocks = [
    { id: 'future', title: '目指す状態' },
    { id: 'measures', title: '具体的な施策' },
    { id: 'reason', title: 'なぜ私が取り組むのか' },
    { id: 'proposals', title: '調査・検討中のテーマ' },
    { id: 'current', title: '現状と課題' },
    { id: 'evidence', title: '根拠となるデータや資料' },
    { id: 'research', title: '調査・検討状況' },
  ]

  return (
    <article className="policy-detail">
      <header className="policy-detail__hero">
        <div className="container">
          <Breadcrumb
            tone="light"
            items={[
              { label: 'ホーム', href: routeHref({ name: 'home', anchor: null }) },
              { label: 'V2MOM・政策', href: routeHref({ name: 'vision' }) },
              { label: '4つの重点政策', href: routeHref({ name: 'policies' }) },
              { label: policy.name },
            ]}
          />
          <div className="policy-detail__hero-inner">
            <div>
              <span className="policy-detail__num" aria-hidden="true">
                {policy.number}
              </span>
              <h1 className="policy-detail__title">{policy.name}</h1>
              <p className="policy-detail__tagline">{policy.tagline}</p>
            </div>
            <div className="policy-detail__hero-media">
              <img src={policy.image} alt="" />
            </div>
          </div>
        </div>
      </header>

      <div className="container container--narrow policy-detail__body">
        <nav aria-label="このページの内容" className="toc toc--policy">
          <ol>
            {blocks.map((b, i) => (
              <li key={b.id}>
                <a href={`#${b.id}`} onClick={b.id === 'proposals' ? openThemes : jumpTo(b.id)}>
                  <span aria-hidden="true">{i + 1}</span>
                  {b.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <Block id="future" n={1} title="目指す状態">
          <p className="policy-detail__summary">{policy.summary}</p>
        </Block>

        <Block id="measures" n={2} title="具体的な施策">
          <ul className="policy-detail__measures">
            {policy.measures.map(m => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p className="policy-detail__data-source-note">
            {policyUpdateNote}（{policyVersion.version}・{formatJaDate(policyVersion.published)}公開）
          </p>
        </Block>

        <Block id="reason" n={3} title="なぜ私が取り組むのか">
          <p className="policy-detail__reason">{policy.reason}</p>
        </Block>

        <section className="policy-detail__section policy-themes" id="proposals" aria-labelledby="proposals-h">
          <details className="policy-themes__details">
            <summary className="policy-themes__summary">
              <h2 className="policy-detail__heading" id="proposals-h">
                <span className="policy-detail__heading-num" aria-hidden="true">
                  4
                </span>
                <span>
                  調査・検討中のテーマ
                  <span className="policy-themes__count">（{themes.length}件）</span>
                </span>
              </h2>
              <span className="policy-themes__icon" aria-hidden="true" />
            </summary>
            <div className="policy-themes__body">
              {themesNote.map(t => (
                <p key={t} className="policy-themes__note">
                  {t}
                </p>
              ))}
              <ol className="policy-detail__initiatives">
                {themes.map((item, i) => (
                  <li key={item.title}>
                    <div className="policy-detail__initiative-left">
                      <span className="policy-detail__initiative-num">{String(i + 1).padStart(2, '0')}</span>
                      <h3>{item.title}</h3>
                      {item.status === 'existing' && item.statusNote && (
                        <span className="status-badge status-badge--existing">関連する既存制度あり</span>
                      )}
                    </div>
                    <div className="policy-detail__initiative-right">
                      <p>{item.desc}</p>
                      {item.status !== 'existing' && (
                        <p className="policy-detail__status-note">既存施策・関連制度を調査中</p>
                      )}
                      {item.status === 'existing' && item.statusNote && (
                        <p className="policy-detail__status-note">
                          関連制度：
                          {(item.related ?? [{ name: item.statusNote, url: item.statusUrl }]).map((r, j, all) => (
                            <span key={r.name}>
                              {r.name}
                              {r.url && (
                                <>
                                  {all.length > 1 ? '（' : ' '}
                                  <a href={r.url} target="_blank" rel="noopener noreferrer">
                                    公式ページ →
                                  </a>
                                  {all.length > 1 && '）'}
                                </>
                              )}
                              {j < all.length - 1 && '、'}
                            </span>
                          ))}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
              <dl className="policy-detail__pending">
                <div>
                  <dt>具体的な提案・検討内容</dt>
                  <dd>検討中</dd>
                </div>
                <div>
                  <dt>実現に向けた課題</dt>
                  <dd>調査中</dd>
                </div>
              </dl>
            </div>
          </details>
        </section>

        <Block id="current" n={5} title="現状と課題">
          {policy.challenges.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="policy-detail__sub">
            <h3 className="policy-detail__subheading">既存の行政施策</h3>
            {policy.existingSystems.map((p, i) => (
              <p key={`es-${i}`}>{p}</p>
            ))}
          </div>
          {hasVoice && (
            <div className="policy-detail__sub">
              <h3 className="policy-detail__subheading">市民の声</h3>
              {policy.voice!.map((v, i) => (
                <figure className="voice-quote" key={i}>
                  <blockquote>{v.quote}</blockquote>
                  <figcaption>{v.context}</figcaption>
                  {v.response && (
                    <div className="voice-quote__response">
                      <p className="voice-quote__response-label">
                        市の考え方{v.responseLabel ? `（${v.responseLabel}）` : ''}
                      </p>
                      <p>{v.response}</p>
                    </div>
                  )}
                </figure>
              ))}
            </div>
          )}
        </Block>

        <Block id="evidence" n={6} title="根拠となるデータや資料">
          {hasData && (
            <div className="policy-detail__sub">
              <h3 className="policy-detail__subheading">数字で見る宇部の現状</h3>
              <p className="policy-detail__data-source-note">
                宇部市の公式計画・アンケート等をもとにした確認済みデータです。
              </p>
              {policy.dataNote && <p className="policy-detail__data-note">⚠️ {policy.dataNote}</p>}
              <div className="policy-detail__data-list">
                {policy.dataPoints!.map((d, i) => (
                  <DataCard key={i} d={d} />
                ))}
              </div>
            </div>
          )}
          <div className="policy-detail__sub">
            <h3 className="policy-detail__subheading">関連資料・出典</h3>
            {policy.sourceList && policy.sourceList.length > 0 ? (
              <SourceList sources={policy.sourceList} />
            ) : (
              <div className="policy-detail__note">
                <p>
                  このページの内容は、対話や情報収集を重ねながら今後も更新していきます。統計データや公的資料など、出典を確認できるものについては、確認が取れ次第この欄に追記していきます。
                </p>
              </div>
            )}
          </div>
        </Block>

        <Block id="research" n={7} title="調査・検討状況">
          {hasEvidence && (
            <div className="policy-detail__sub">
              <h3 className="policy-detail__subheading">調査結果から考えられること</h3>
              <dl className="evidence-list">
                {policy.issuesEvidence!.confirmed.length > 0 && (
                  <div className="evidence-list__row">
                    <dt>データから確認できること</dt>
                    <dd>
                      <ul>
                        {policy.issuesEvidence!.confirmed.map((t, i) => (
                          <li key={i}>{t}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
                {policy.issuesEvidence!.considerations.length > 0 && (
                  <div className="evidence-list__row evidence-list__row--considerations">
                    <dt>考えられる課題（推測）</dt>
                    <dd>
                      <ul>
                        {policy.issuesEvidence!.considerations.map((t, i) => (
                          <li key={i}>{t}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
                {policy.issuesEvidence!.analysisGaps.length > 0 && (
                  <div className="evidence-list__row">
                    <dt>さらに調査が必要なこと</dt>
                    <dd>
                      <ul>
                        {policy.issuesEvidence!.analysisGaps.map((t, i) => (
                          <li key={i}>{t}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}
          {hasResearch && (
            <div className="policy-detail__sub">
              <h3 className="policy-detail__subheading">調査の進み具合</h3>
              <p className="policy-detail__data-source-note">{formatJaDate(researchAsOf)}時点</p>
              <div className="research-group research-group--plain">
                <ResearchStatusList slug={policy.slug} />
              </div>
              <p className="policy-detail__research-link">
                <a href={researchHref(policy.slug)}>政策調査のページで見る →</a>
              </p>
            </div>
          )}
          {indicator && (
            <div className="policy-detail__sub">
              <h3 className="policy-detail__subheading">評価指標（検討中）</h3>
              <p>
                成果指標の候補：{indicator.body}
                目標値は、指標の定義と計測方法を整理してから設定します。
              </p>
            </div>
          )}
          {issuesEnabled && <PolicyIssues slug={policy.slug} level={3} />}
          <p className="policy-detail__updated">最終更新日：{formatJaDate(policyDefinitionUpdated)}</p>
        </Block>

        <p className="policy-detail__history-link">
          <a href={routeHref({ name: 'changes' })} className="btn btn--secondary">
            すべての政策の変更履歴を見る →
          </a>
        </p>

        <div className="policy-detail__cta">
          <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">
            <IconLine />
            LINE公式に登録する
          </a>
          <a href={associationFormUrl} target="_blank" rel="noopener noreferrer" className="btn btn--secondary btn--lg">
            後援会に入会する
          </a>
        </div>
      </div>

      <div className="policy-detail__others">
        <div className="container">
          <h2 className="policy-detail__others-heading">他の政策も見る</h2>
          <div className="policy-detail__others-grid">
            {others.map(p => (
              <a key={p.slug} href={routeHref({ name: 'policy', slug: p.slug })} className="policy-detail__other-card">
                <span aria-hidden="true">{p.number}</span>
                <div>
                  <strong>{p.name}</strong>
                  <p>{p.tagline}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

/** The table of contents link to the closed 調査・検討中のテーマ opens it first. */
function openThemes(e: MouseEvent) {
  const details = document.querySelector<HTMLDetailsElement>('#proposals details')
  if (details) details.open = true
  jumpTo('proposals')(e)
}

function Block({ id, n, title, children }: { id: string; n: number; title: string; children: ReactNode }) {
  return (
    <section className="policy-detail__section" id={id} aria-labelledby={`${id}-h`}>
      <h2 className="policy-detail__heading" id={`${id}-h`}>
        <span className="policy-detail__heading-num" aria-hidden="true">
          {n}
        </span>
        {title}
      </h2>
      {children}
    </section>
  )
}
