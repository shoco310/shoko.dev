/**
 * 「応援する」ページ (#/support) の文言。指示書 2026-12-17「応援する」ページの新設
 * の指定どおり。リーフレットの QR コードはこのページを指すので、寄附の受付方法
 * などが変わったときは、このファイルだけを書き換えれば済むようにしている。
 */

export const supportPage = {
  en: 'SUPPORT',
  title: 'さとうしょうこの活動を応援する',
  message: '誰もが挑戦できる宇部へ。',
  lead: [
    'さとうしょうこ後援会では、活動や目指す未来に共感し、応援してくださる方を募集しています。',
    '後援会への入会、寄附、活動情報のシェアなど、応援の形はさまざまです。ご自身に合った方法で、活動を応援いただけると嬉しいです。',
  ],
}

export const supportMembership = {
  title: '後援会に入会する',
  body: [
    'さとうしょうこの活動や目指す未来に共感し、継続的に応援してくださる方を募集しています。',
    '後援会を通じて、活動報告やイベント情報などをお届けします。',
  ],
  cta: '後援会に入会する',
}

export type DonationLink = { label: string; href: string }
export type DonationFaq = { q: string; a: string }

/**
 * 寄附の案内。status が 'preparing' のあいだは準備中の案内だけを表示し、
 * 下の項目は使わない。受付を始めるときは status を 'open' にして、
 * 決まった項目だけを埋める（空の項目は表示されない）。
 */
export type Donation = {
  status: 'preparing' | 'open'
  title: string
  body: string
  preparing: { label: string; text: string }
  /** 寄附金の活用目的 */
  purpose?: string[]
  /** 寄附の受付方法 */
  methods?: string[]
  /** 寄附に関する注意事項・法令上の制限 */
  notes?: string[]
  /** 寄附者情報の取り扱い */
  privacy?: string[]
  /** 寄附申し込みフォーム */
  form?: DonationLink
  /** よくある質問 */
  faq?: DonationFaq[]
}

export const donation: Donation = {
  status: 'preparing',
  title: '寄附で応援する',
  body: '地域での活動や情報発信、市民の皆さまとの対話の機会づくりなど、政治活動を継続するための資金面でのご支援についてご案内します。',
  preparing: {
    label: '寄附受付準備中',
    text: '現在、寄附の受付に向けた準備を進めています。受付方法や詳細については、準備が整い次第、こちらのページでお知らせします。',
  },
}

export const supportShare = {
  title: '活動を知る・広める',
  body: [
    '日々の活動を知っていただくことや、活動情報を周囲の方にシェアしていただくことも、大切な応援の一つです。',
    '各SNSを通じて、活動報告やイベント情報を発信しています。',
  ],
}

export const supportOthers = {
  title: 'その他の関わり方',
  join: {
    title: '活動に参加したい方',
    text: '地域活動やイベント運営など、ボランティアとして活動に参加したい方はこちら。',
    cta: '活動に参加する',
  },
  voice: {
    title: '意見やアイデアを届けたい方',
    text: '宇部での暮らしの中で感じていることや、もっとよくしたいことをお聞かせください。',
    cta: '自分の声を届ける',
  },
}
