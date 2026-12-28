import type { ReactNode } from 'react'

/** Plain wrapper (the scroll animations were removed in the 2026-11 design refresh). */
// Message text: 本人メッセージ from the 2026-12-17 update (fixed wording).
function Block({ children }: { children: ReactNode }) {
  return <div>{children}</div>
}

export default function Greeting({
  en = 'GREETING',
  title = 'ごあいさつ',
}: { en?: string; title?: string } = {}) {
  return (
    <section id="message" className="section section--tint">
      <div className="container">

        <Block>
          <div className="section-heading">
            <span className="section-heading__en" aria-hidden="true">{en}</span>
            <h2 className="section-heading__ja">{title}</h2>
            <div className="section-heading__line" />
          </div>
        </Block>

        <div className="greeting__body">

          <Block>
            <p className="greeting__lead">地元で、挑戦する人を増やしたい。</p>
          </Block>

          <Block>
            <p>
              宇部市東岐波で育ち、21歳で母になりました。シングルマザーとして子どもを育てながら働き、悩み、迷い、それでも一歩ずつ挑戦を続けてきました。
            </p>
            <p>
              28歳で地元を離れ、東京のIT業界へ。エンジニアとして技術を学び、技術広報やコミュニティ運営に携わるなかで、多くの人が新しい一歩を踏み出す瞬間を見てきました。私自身も、学ぶ機会と、応援してくれる仲間に何度も助けられてきました。
            </p>
            <p>今度は私が、これまで受け取ってきたものを、育ったまちに返したい。</p>
            <p>
              このまちで暮らすことも、外に出ることも、再び戻ってくることも、自分の意思で選べること。そして、どこに暮らしていても、自分の可能性を諦めなくていいこと。
            </p>
            <p>そんな環境を、皆さんと一緒につくっていきたいと思っています。</p>
            <p>このまちの未来のために、全力で走り続けます！</p>
          </Block>

          <div className="greeting__divider" />
          <Block>
            <p>
              <strong>人の可能性は、生まれた環境や年齢で決まるものではありません。</strong>
            </p>
            <p>挑戦を強いるのではなく、やりたいときに選べる環境を増やします。</p>
          </Block>

          <Block>
            <div>
              <img src="/images/more-challenge.png" alt="誰もが挑戦できるまちへ。" loading="lazy" />
            </div>
          </Block>

          <Block>
            <a
              href="https://note.com/satoshoco/n/n073cb334dd8b"
              target="_blank"
              rel="noopener noreferrer"
              className="note-card"
            >
              <div className="note-card__icon">📝</div>
              <div className="note-card__content">
                <span className="note-card__label">note</span>
                <span className="note-card__title">決意表明の全文を読む</span>
              </div>
              <span className="note-card__arrow">→</span>
            </a>
          </Block>

        </div>
      </div>
    </section>
  )
}
