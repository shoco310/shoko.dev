/**
 * 議ins の本人確認済みバッジ（公式の埋め込みコードのとおり）。リンク先・画像・
 * 代替テキスト・サイズは議ins の指定から変えない。説明文は付けない。
 */
export const giinsProfileUrl = 'https://giins.jp/m/さとうしょうこ-4ec55'

export default function GiinsBadge({ className = '' }: { className?: string }) {
  return (
    <a className={`giins-badge ${className}`.trim()} href={giinsProfileUrl} target="_blank" rel="noopener noreferrer">
      <img src="https://giins.jp/badge/giins-verified.svg" alt="議ins 本人確認済みの議員ページ" width={220} height={60} loading="lazy" />
    </a>
  )
}
