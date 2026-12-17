/**
 * 参加導線の文言 (指示書 2026-12-17 v1.0, section 8). Shared by the top page
 * (TakePartSection), #/join and #/voice so the wording stays the same.
 *
 * voice.text stops before the sentence about publishing summaries with the
 * sender's consent: the form has no per-submission publication consent, so
 * that sentence is not used until such a mechanism exists (reported to the
 * operator on 2026-12-17).
 */
export const participationHeading = '宇部の未来づくりに参加しませんか？'

export const participation = {
  voice: {
    title: '声を届ける',
    text: '宇部での暮らしの中で感じている困りごとや、もっとよくしたいことを教えてください。名前や連絡先の入力は任意です。投稿内容は原則非公開です。',
  },
  volunteer: {
    title: '活動に参加する',
    text: '地域活動やイベント運営、広報などをお手伝いしてくださるボランティアを募集しています。経験・知識は不要です。できるときに、できる範囲でご参加ください。',
    note: '原則無償のボランティアです。',
  },
  support: {
    title: '活動を応援する',
    association: 'さとうしょうこ後援会では、活動を応援してくださる方を募集しています。',
    line: 'LINE公式アカウントでは、活動報告やイベント情報をお届けします。',
  },
}
