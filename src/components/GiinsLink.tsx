/**
 * 議ins のプロフィールへの文字リンク。公式バッジ画像は「議員の情報を見る」と
 * 書かれていて現職と誤解されかねないため、運営者の判断（2026-12-20）で
 * サイトの文字リンクに置き換えた。説明文は付けない。
 */
export const giinsProfileUrl = 'https://giins.jp/m/さとうしょうこ-4ec55'

export default function GiinsLink({ className = '' }: { className?: string }) {
  return (
    <p className={`giins-link ${className}`.trim()}>
      <a href={giinsProfileUrl} className="ui-textlink" target="_blank" rel="noopener noreferrer">
        議insを見る
        <span aria-hidden="true">↗</span>
        <span className="visually-hidden">（新しいタブで開きます）</span>
      </a>
    </p>
  )
}
