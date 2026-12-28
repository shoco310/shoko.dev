/**
 * Whether a related municipal system/program was confirmed for this ACTION
 * item — NOT a statement of policy approach:
 * - 'existing'     : a related existing system/program was confirmed against
 *                    a primary source (statusNote names it). The badge this
 *                    produces ("関連する既存制度あり") only says that system
 *                    exists and relates to this item — it does not promise
 *                    that the item means expanding it, coordinating it with
 *                    others, or building something new alongside it. Which
 *                    of those this initiative actually pursues is an
 *                    unmade policy decision, not implied by this flag.
 * - 'unconfirmed'  : whether a related existing system exists has not been
 *                    fully investigated — NOT the same as "no existing
 *                    system" or "new system". Shown as 「既存施策・関連制度を
 *                    調査中」 (2026-12-17); never render this as "新規制度"
 *                    or "制度なし".
 */
export type ActionStatus = 'existing' | 'unconfirmed'

export interface PolicyInitiative {
  /**
   * 調査・検討中のテーマ (the original 24 research themes; titles are the
   * original research names, 指示書 2026-12-20 統合版). 23 are shown: E5 is
   * merged into W5 on the site only (指示書 2026-12-20 学び直しの統合).
   * Kept as the record of
   * what is being researched, shown apart from `measures` — not the public
   * policy itself, and not abolished either.
   */
  title: string
  /** Theme description — fixed wording from the 2026-12-17 follow-up (W5 updated 2026-12-20) */
  desc: string
  status: ActionStatus
  /** Named related program(s)/system(s), shown only when status === 'existing' */
  statusNote?: string
  /** Official page for the program named in statusNote — only when a single, verified match exists */
  statusUrl?: string
  /**
   * Several related programs, each with its own official page (if any).
   * Used instead of statusNote/statusUrl when a theme carries more than one.
   */
  related?: { name: string; url?: string }[]
  /**
   * Kept as the original research record but not shown on the site: the theme
   * is shown as part of another theme (the slug of the policy it moved to).
   */
  mergedInto?: string
}

export interface DataBreakdown {
  label: string
  value: string
  /** 0-100. Only set when this row is safe to visualize as a simple bar (see DataPoint.chartable). */
  barPct?: number
}

export interface DataStat {
  /** Short qualifier for this specific number (e.g. "小学校", "令和8年度採択件数") */
  label: string
  /** The number itself, exactly as confirmed against the primary source */
  value: string
  /**
   * 0-100. Only set when this stat is a percentage on a confirmed, stated
   * base that is safe to show as a bar alongside the other `stats` entries
   * of the same DataPoint (i.e. they all answer the same question).
   */
  barPct?: number
}

export interface DataPoint {
  label: string
  /**
   * The primary hero number(s) for this card, rendered large and in pink.
   * Use more than one entry only when the numbers share the same
   * question/context and are being intentionally grouped (e.g. a funnel, or
   * a 小学校／中学校 split of the same measure) — never group numbers from
   * different questions or denominators here.
   */
  stats?: DataStat[]
  /** Fallback single hero value/phrase when `stats` isn't used. */
  value: string
  /**
   * True when `value` is a qualitative finding (e.g. "most common answer"),
   * not a number — rendered as a bold highlighted statement rather than a
   * giant hero figure.
   */
  highlight?: boolean
  /** Short, already-confirmed plain-language explanation of what the number means. */
  description?: string
  /** 調査年・対象（例："令和6年7月／市内高校生"） */
  survey: string
  /** 出典表記（例："宇部市人口ビジョン【改訂版】p.31"） */
  source: string
  sourceUrl?: string
  breakdown?: DataBreakdown[]
  /**
   * Only true when every breakdown row answers the same question with a
   * confirmed, shared base — safe to render as comparable bars. Rows from
   * different questions or denominators must NOT be charted together.
   */
  chartable?: boolean
  /** Extra caveat shown directly under this one card */
  note?: string
}

export interface VoiceQuote {
  quote: string
  context: string
  response?: string
  responseLabel?: string
}

export interface PolicyIssues {
  confirmed: string[]
  considerations: string[]
  analysisGaps: string[]
}

export interface SourceItem {
  label: string
  url?: string
  type: 'primary' | 'report' | 'reference'
}

export interface Policy {
  slug: string
  number: string
  emoji: string
  name: string
  tagline: string
  image: string
  /** 目指す状態 (概要) — v1.0 wording, 指示書 2026-12-20 (10施策) */
  summary: string
  /** 対象 (2026-12-17). Not shown since v1.0: kept as the earlier record. */
  target: string
  /**
   * 施策 of the public policy (指示書 2026-12-20, 10施策 version). This is the
   * main display of the policy: 4分野・10施策 (3・2・2・3). Do not pad a field
   * to match the others.
   */
  measures: string[]
  /** なぜ私が取り組むのか — the candidate's own words; shown on the policy page only */
  reason: string
  /** 政策の背景 (2026-12-17). Not shown since v1.0: kept as the earlier record. */
  background: string[]
  initiatives: PolicyInitiative[]
  challenges: string[]
  existingSystems: string[]
  /** DATA section — confirmed statistics only */
  dataPoints?: DataPoint[]
  dataNote?: string
  /** VOICE section — omitted entirely when empty (no individually-attributable opinion found) */
  voice?: VoiceQuote[]
  /** Evidence-labeled findings shown alongside (not replacing) the existing challenges/existingSystems prose */
  issuesEvidence?: PolicyIssues
  sourceList?: SourceItem[]
}

/**
 * Wording below follows the shared definition with the leaflet and V2MOM
 * (指示書 2026-12-17 v1.0). Names, order, headings, body text, themes and
 * 対象 are fixed: do not reword them here.
 */
/**
 * 最終更新日 of the policy content. Change it only when the policy content
 * itself changes (and record the change and reason in 政策の変更履歴) —
 * never for a deploy or a small design fix.
 */
export const policyDefinitionUpdated = '2026-12-20'

/**
 * Versions of the public policy (指示書 2026-12-20), newest last. Separate
 * from the internal V2MOM manuscript version (v2momMeta.version).
 * `published` is the day the version actually went live on this site — set
 * it on release, not on the decision day.
 *   v1.0  4分野・10施策 (first public version). An 8施策 draft was live for a
 *         few hours on 2026-12-20; the user chose to start counting here.
 */
export const policyVersions = [{ version: 'v1.0', published: '2026-12-20' }]
export const policyVersion = policyVersions[policyVersions.length - 1]

/** Shown on the policy pages (fixed wording, 指示書 2026-12-20). */
export const policyUpdateNote = '政策は、市民の皆さんの声や調査結果を踏まえ、必要に応じて更新していきます。'

/** Shown when the 調査・検討中のテーマ are opened (fixed wording, 指示書 2026-12-20 統合版). */
export const themesNote = [
  '政策の具体化に向けて、調査・検討しているテーマです。',
  '宇部市の現状や既存の取り組み、市民の皆さんの声を踏まえ、必要性や実現可能性を検討しながら、今後の政策に反映していきます。',
]

/** Lead for 市政への基本姿勢 (fixed wording, 2026-12-17). */
export const civicStanceLead = '見える・参加できる・改善し続ける。この3つは、すべての政策に共通する市政への基本姿勢です。'

/** 市政への基本姿勢 — supports all four policies, not only 04. */
export const civicStance: { title: string; text: string }[] = [
  {
    title: '見える市政',
    text: '予算や事業の進捗、政策の成果など、市政に関する情報を市民がわかりやすく確認できる状態を目指します。',
  },
  {
    title: '参加できる市政',
    text: '年齢や生活環境にかかわらず、市民が意見を届け、地域の未来づくりに関われる仕組みを目指します。',
  },
  {
    title: '改善し続ける市政',
    text: 'データと現場の声をもとに、政策の効果や課題を確認し、よりよい取り組みへと改善し続ける市政を目指します。',
  },
]

export const policies: Policy[] = [
  {
    slug: 'education',
    number: '01',
    emoji: '📚',
    name: '教育・人材育成',
    tagline: '子どもたちが、自分の未来を自分で選べる。',
    image: '/images/policy-education.jpg',
    summary:
      '家庭環境や暮らす場所にかかわらず、子どもたちが多様な仕事や生き方に出会い、自分の可能性を広げられる学びの環境を目指します。',
    target: '子ども、学生、社会人、シニアなど、すべての世代。',
    measures: [
      '多様な仕事や生き方に出会えるキャリア教育',
      'IT・AI・ものづくりの実践的な学び',
      '家庭環境や地域による体験格差の解消',
    ],
    reason:
      '私自身、学生だった頃は、将来の仕事やキャリアについて教えてくれる人や、目標となる人に出会う機会が少なく、選択肢を十分に知ることができませんでした。地元を離れ、多様な人や仕事に出会ったことで、自分の可能性が広がりました。子どもたちが早い段階からさまざまな世界を知り、自分で未来を選べる環境をつくりたいと考えています。',
    background: [
      '人は、知らない世界を自分の選択肢にすることはできません。どのような仕事や生き方があるのか、どのような可能性が自分にあるのかを知る機会は、人生の選択肢を広げる第一歩です。',
      '学びは、子どもの頃だけのものではありません。社会人になってからも、子育て中でも、年齢を重ねてからも、新しいことを学び、可能性を広げることができます。',
      '家庭環境や暮らす場所、年齢にかかわらず、多様な人や価値観に出会い、学び続けられる環境が必要だと考えています。',
    ],
    initiatives: [
      {
        title: 'IT・AI教育とプログラミング体験',
        desc: 'デジタル技術を使いこなす力や、自ら考え、つくり出す力を育むため、IT・AI・プログラミングに触れ、実践できる学びの機会を広げます。',
        status: 'unconfirmed',
      },
      {
        title: '家庭環境・地域による学び・体験格差',
        desc: '家庭の経済状況や暮らす地域にかかわらず、子どもたちが多様な学びや体験、人との出会いを得られる環境を目指します。',
        status: 'unconfirmed',
      },
      {
        title: '不登校の子どもの多様な学びの場',
        desc: '学校への登校だけを唯一の選択肢とせず、一人ひとりの状況に応じた学びの場や、安心して過ごせる居場所につながれる環境を目指します。',
        status: 'existing',
        statusNote: '校内ふれあい教室（全12中学校）、フリースクール等利用支援補助金、訪問型家庭教育支援事業',
      },
      {
        title: '地域企業・大学と連携したキャリア教育',
        desc: '地域企業や大学、高専、さまざまな分野で活躍する人との出会いを通じて、子どもたちが多様な仕事や生き方を知り、自分の将来を考える機会を広げます。',
        status: 'unconfirmed',
      },
      {
        // E5 (原調査). Not shown since 2026-12-20: merged into work's
        // 「学び直し・再就職・キャリア形成」. Data kept as the research record.
        title: '社会人・シニアの学び直し',
        desc: '年齢や経験にかかわらず、新しい知識やスキルを身につけ、仕事や生活、地域活動に生かせる学びの機会を広げます。',
        status: 'existing',
        statusNote: 'うべシニア大学',
        mergedInto: 'work',
      },
    ],
    challenges: [
      '多くの地方都市と同様に、宇部でも若い世代の流出や人口減少が課題となっています。学びや挑戦の機会が都市部に偏りやすく、「やりたいことがあれば都市部へ」という考え方が当たり前になりつつあることも、その一因だと感じています。',
      'また、家庭環境や地域によって、子どもたちが得られる学びや体験の機会に差が生まれやすいという課題もあります。',
    ],
    existingSystems: [
      '宇部市にもすでに教育・子育てに関する取り組みや支援制度があります。まずはこうした既存の取り組みを丁寧に把握し、現場の声を聞きながら、より使いやすく、より多くの人に届く形に改善できないかを検討していきます。',
      '特に、情報が届きにくい・申請の手続きが分かりにくいといった「制度はあるのに使われにくい」状態を減らしていくことを重視します。',
    ],
    dataPoints: [
      {
        label: '不登校児童生徒数',
        value: '388人',
        survey: '令和5年度／市立小中学校',
        source: '宇部市こども計画（令和7年3月）p.29',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/023/097/ubeshikodomokeikaku.pdf',
        note: '令和元年度から増加傾向にあり、令和5年度は過去最高の人数',
      },
      {
        label: '就学援助認定率',
        value: '',
        stats: [
          { label: '小学校', value: '17.84%', barPct: 17.84 },
          { label: '中学校', value: '19.75%', barPct: 19.75 },
        ],
        survey: '令和5年／市立小中学校の児童生徒',
        source: '宇部市こども計画（令和7年3月）p.22',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/023/097/ubeshikodomokeikaku.pdf',
        breakdown: [
          { label: '小学校 認定者数（児童数に対する率）', value: '1,376人' },
          { label: '中学校 認定者数（生徒数に対する率）', value: '801人' },
        ],
        note: '就学援助を受けている児童生徒の認定率です。体験・学習機会の格差そのものを直接測定した数値ではありません。',
      },
      {
        label: 'うべシニア大学 修了者数',
        value: '',
        stats: [
          { label: '令和5年度実績（見込）', value: '35人' },
          { label: '令和8年度目標（値）', value: '40人' },
        ],
        survey: '第9期宇部市高齢者福祉計画',
        source: '第9期宇部市高齢者福祉計画【概要版】（令和6年3月）',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/005/423/9gaiyou.pdf',
        note: '実績（見込）と目標は年度が異なります。混同しないでください。',
      },
    ],
    issuesEvidence: {
      confirmed: [
        '不登校児童生徒数は令和元年度から増加傾向にあり、令和5年度は過去最高の388人となっている。',
        '就学援助認定率は小学校17.84%・中学校19.75%である（児童生徒に占める認定者の割合）。',
      ],
      considerations: [
        '不登校支援（校内ふれあい教室）は中学校を中心に整備されており、小学校への展開は今後の課題である可能性がある（出典：地元紙報道）。',
      ],
      analysisGaps: [
        'IT・AI教育の実施状況、家庭環境による体験格差の当事者調査、地元企業・大学とのキャリア教育連携の実績については、今回確認できる資料がなく分析していない。',
      ],
    },
    sourceList: [
      { label: '宇部市こども計画（令和7年3月）', url: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/023/097/ubeshikodomokeikaku.pdf', type: 'primary' },
      { label: '第9期宇部市高齢者福祉計画【概要版】（令和6年3月）', url: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/005/423/9gaiyou.pdf', type: 'primary' },
      { label: '不登校、コロナ禍に急増 市教委「校内ふれあい教室」を拡充【宇部】｜宇部日報デジタルSARATTO', url: 'https://ubenippo.co.jp/2024/03/01/3327969/', type: 'report' },
    ],
  },
  {
    slug: 'work',
    number: '02',
    emoji: '💼',
    name: '仕事・産業振興',
    tagline: '地方にいながら、自分らしく働ける。',
    image: '/images/policy-work.jpg',
    summary:
      '新しいスキルを身につけ、一人ひとりが自分の可能性やキャリアを広げられる環境を目指します。',
    target: '地域企業、経営者、働く人、学生、起業希望者、再就職希望者など。',
    measures: [
      'IT・AIスキルの習得とキャリア形成の支援',
      'テレワーク・副業・再就職など、多様な働き方の支援',
    ],
    reason:
      '私はエンジニアとしてITの世界に入り、技術を学び、人とつながることで仕事やキャリアの選択肢を広げてきました。その後、技術コミュニティの運営や起業にも携わってきました。暮らす場所や年齢、これまでの経験にかかわらず、学び直しや新しい働き方に挑戦できる機会を広げたいと考えています。',
    background: [
      'デジタル技術の進化や働き方の多様化により、暮らす場所と働く場所の関係は変化しています。都市部に移住することだけが、新しい仕事やキャリアに出会うための選択肢ではありません。',
      '一方で、地域の企業が持つ技術や経験、人材は、宇部の産業を支える大切な財産です。これまで培ってきた強みを次の世代につなぎながら、新しい技術や事業、人材との接点を増やすことも重要です。',
      '地域企業の成長と、一人ひとりのキャリア形成の両方を支え、宇部に暮らしながら多様な仕事や働き方を選べる環境が必要だと考えています。',
    ],
    initiatives: [
      {
        title: '中小企業のデジタル・AI活用',
        desc: '地域企業が自社の課題や事業に合ったデジタル技術・AIを活用し、業務の効率化や新たな価値の創出につなげられる環境を目指します。',
        status: 'existing',
        statusNote: '宇部市中小企業等DX推進事業費補助金',
        statusUrl: 'https://www.city.ube.yamaguchi.jp/shisei/hojyojyosei/1010994/1028886.html',
      },
      {
        title: '起業・新規事業・スタートアップ支援',
        desc: '新しい事業に挑戦したい人や企業が、相談先、人材、資金、事業機会などの必要な支援につながれる環境を目指します。',
        status: 'unconfirmed',
      },
      {
        title: '事業承継と人材確保',
        desc: '地域企業が培ってきた技術や事業を次の世代につなぎ、持続的な経営と新たな成長を支える環境づくりに取り組みます。',
        status: 'unconfirmed',
      },
      {
        title: 'テレワーク・副業など多様な働き方',
        desc: '宇部に暮らしながら、市内外の仕事やさまざまな働き方を選択できるよう、柔軟な働き方を支える環境づくりに取り組みます。',
        status: 'unconfirmed',
      },
      {
        // W5 + E5 (指示書 2026-12-20). Before: 「再就職・キャリア形成」 /
        // 「年齢や離職期間、家庭環境にかかわらず、再就職やキャリアチェンジに必要な
        // 情報、学び、仕事の機会につながれる環境を目指します。」
        title: '学び直し・再就職・キャリア形成',
        desc: '年齢や経験、離職期間、家庭環境にかかわらず、新しい知識やスキルを身につけ、再就職やキャリアチェンジ、仕事や生活、地域活動に生かせる機会を広げます。',
        status: 'existing',
        statusNote: 'うべシニア大学、宇部市シルバー人材センター',
        related: [
          { name: 'うべシニア大学' },
          { name: '宇部市シルバー人材センター', url: 'https://webc.sjc.ne.jp/ubesc/index' },
        ],
      },
      {
        title: '企業・大学・市内外の人材をつなぐ仕組み',
        desc: '地域企業と大学・高専、市内外の多様な人材との交流や連携を促し、新しい事業、技術、人材育成につながる機会を広げます。',
        status: 'unconfirmed',
      },
    ],
    challenges: [
      '宇部を含む多くの地方都市で、若者や働く世代の流出、後継者不足による事業承継の課題が指摘されています。「挑戦したい仕事が地元にない」と感じて地域を離れる選択をする人も少なくありません。',
      '一方で、リモートワークや副業など、場所を選ばない働き方が広がりつつある今だからこそ、地元にいながら挑戦できる環境をつくれる可能性があると考えています。',
    ],
    existingSystems: [
      '創業支援や中小企業支援など、宇部市にもすでに関連する制度があります。まずはそれらの制度がどれだけ知られ、活用されているかを確認し、利用者目線で分かりやすく届く形に改善できないかを検討していきます。',
    ],
    dataPoints: [
      {
        label: '高校生の進学・進学先希望',
        value: '',
        stats: [
          { label: '回答者のうち進学を希望する割合', value: '8割' },
          { label: 'そのうち市外への進学希望', value: '7割超' },
        ],
        description: '進学希望者の多くが、市外への進学を希望している。',
        survey: '令和6年7月／市内高校生',
        source: '宇部市人口ビジョン【改訂版】p.31',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/007/034/vision202503.pdf',
        note: '「7割超」は全回答者ではなく、進学希望者（回答者の8割）のうちの割合です。異なる母数のため、この2つを同じグラフでは示していません。',
      },
      {
        label: '宇部市を選ばない理由（高校生・大学生共通）',
        value: '「希望する就職先がないから」が最多',
        highlight: true,
        survey: '令和6年7月／市内高校生・大学生等',
        source: '宇部市人口ビジョン【改訂版】p.33, 42-43',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/007/034/vision202503.pdf',
      },
      {
        label: '市内企業の正社員不足感',
        value: '',
        stats: [{ label: '正社員が「不足」＋「やや不足」', value: '6割超' }],
        survey: '令和6年7月／市内立地企業（n=223）',
        source: '宇部市人口ビジョン【改訂版】p.46',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/007/034/vision202503.pdf',
      },
      {
        label: '中小企業等DX推進事業費補助金',
        value: '',
        stats: [{ label: '令和8年度採択件数', value: '5者' }],
        description: '補助率2/3・上限100万円（募集は終了）',
        survey: '令和8年度（募集は終了）',
        source: '宇部市公式ウェブサイト（2026年8月26日更新）',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/shisei/hojyojyosei/1010994/1028886.html',
        note: '原文：「審査を行った結果、5者を補助対象事業者として採択しました」',
      },
      {
        label: '企業の働き方に関する取組（3つの異なる設問）',
        value: '',
        stats: [
          { label: '女性社員活躍推進：勤務形態の多様化(テレワーク等)', value: '3割超' },
          { label: 'ワークライフバランス推進：有給休暇の取得促進', value: '約7割' },
          { label: '子育て支援：短時間勤務制度', value: '約5割' },
        ],
        survey: '令和6年7月／市内立地企業',
        source: '宇部市人口ビジョン【改訂版】p.51-52',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/007/034/vision202503.pdf',
        note: '3つは選択肢構成が異なる別々の設問です。パーセンテージを横並びで比較しないでください（グラフ化していません）。',
      },
    ],
    issuesEvidence: {
      confirmed: [
        '若者（高校生・大学生）が宇部市を就職先に選ばない最大の理由は「希望する就職先がないから」である（別々の設問への回答）。',
        '市内企業の6割超が正社員「不足」「やや不足」と回答している（別の設問への回答）。',
      ],
      considerations: [
        '両者は同じ調査の異なる設問への回答であり、求職者が希望する職種・待遇と、企業が募集する職種・待遇を直接突き合わせたものではない。',
      ],
      analysisGaps: [
        '職種・待遇（給与水準）・勤務地等を対応させた分析は実施していない。そのため、両者を「需給のミスマッチ」と断定することはできない。',
      ],
    },
    sourceList: [
      { label: '宇部市人口ビジョン【改訂版】（令和7年3月）', url: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/007/034/vision202503.pdf', type: 'primary' },
      { label: '令和8年度 宇部市中小企業等DX推進事業費補助金｜宇部市公式ウェブサイト', url: 'https://www.city.ube.yamaguchi.jp/shisei/hojyojyosei/1010994/1028886.html', type: 'primary' },
      { label: '中小企業DX支援――北九州市DX推進ラボ', url: 'https://local-iot-lab.ipa.go.jp/lab/editor/article/2024040900800.html', type: 'reference' },
    ],
  },
  {
    slug: 'childcare',
    number: '03',
    emoji: '🌱',
    name: '子育て・暮らしの支援',
    tagline: 'ライフステージにかかわらず、自分らしく暮らせる。',
    image: '/images/policy-childcare.jpg',
    summary:
      '子育てや介護を一人で抱え込まず、必要な支援や人とのつながりを得ながら、自分らしく暮らせる環境を目指します。',
    target: '子育て世帯、ひとり親家庭、介護を担う方、高齢者、障害のある方を含む、すべての市民。',
    measures: [
      '子育て・介護と仕事を両立できる環境づくり',
      '妊娠期から子育て期の相談・交流の充実と孤立防止',
    ],
    reason:
      '私はシングルマザーとして子どもを育てながら働き、キャリアを築いてきました。また、仕事を通じて人と人をつなぐコミュニティづくりに取り組んできました。子育てや介護を理由に自分の人生や仕事を諦めなくていいように、孤立を防ぎ、必要な支援や人とのつながりを得られる環境をつくりたいと考えています。',
    background: [
      '人生には、結婚、出産、子育て、仕事、介護など、さまざまなライフステージがあります。そのなかで、自分が望む生き方を、経済的な事情や家庭環境、支援の不足によって諦めざるを得ないことがあります。',
      '少子化は社会全体で向き合うべき課題ですが、結婚や出産を一律に求めるのではなく、一人ひとりの意思を尊重し、希望するライフプランを選べる環境を整えることが大切です。',
      'また、年齢や障害の有無、暮らす地域にかかわらず、必要な支援や移動手段を利用でき、地域とのつながりを持ちながら安心して暮らせることも重要です。',
      '人生のさまざまな場面で、誰もが自分らしい選択をできる環境が必要だと考えています。',
    ],
    initiatives: [
      {
        title: '希望する結婚・出産・子育て',
        desc: '結婚や出産に対する一人ひとりの意思を尊重し、希望するライフプランを経済的・社会的な理由で諦めなくてよい環境を目指します。',
        status: 'unconfirmed',
      },
      {
        title: '病児保育・一時預かり・放課後の居場所',
        desc: '子どもの急な体調不良や保護者の仕事、家庭の事情に応じて必要な支援を利用でき、子どもも保護者も安心して過ごせる環境を目指します。',
        status: 'existing',
        statusNote: '病児保育（すくすくハウス）、幼稚園一時預かり推進事業',
      },
      {
        title: '妊娠期から子育て期の相談・孤立防止',
        desc: '妊娠、出産、子育てに関する不安や悩みを一人で抱え込まず、必要な相談先や支援、地域とのつながりを得られる環境を目指します。',
        status: 'unconfirmed',
      },
      {
        title: 'ひとり親家庭を含む多様な家庭への支援',
        desc: '家族のかたちや経済状況にかかわらず、必要な生活・就労・子育て支援につながり、子どもたちが安心して成長できる環境を目指します。',
        status: 'unconfirmed',
      },
      {
        title: '育児・介護と仕事の両立',
        desc: '育児や介護を担う人が、家庭での責任と仕事、学び、社会参加を両立し、自分が望む働き方や生き方を選べる環境を目指します。',
        status: 'unconfirmed',
      },
      {
        title: '高齢者・障害のある方の生活環境',
        desc: '年齢や障害の有無にかかわらず、必要な情報や生活サービスにアクセスでき、地域とのつながりを持ちながら自分らしく暮らせる環境を目指します。',
        status: 'unconfirmed',
      },
      {
        title: '通学・通勤・通院・買い物の移動手段',
        desc: '暮らす地域や年齢、自家用車の有無にかかわらず、日常生活に必要な移動手段を確保できるよう、地域の実情に応じた公共交通や移動支援のあり方を検討します。',
        status: 'existing',
        statusNote: '宇部市地域公共交通計画、デマンドバス（2018年〜）',
      },
    ],
    challenges: [
      '子育てや家事、仕事を一人で抱え込みやすい状況は、宇部に限らず多くの地域で共通する課題です。相談先が分かりにくい、頼れる人が近くにいないといった声も聞かれます。',
      '出産や育児をきっかけにキャリアを諦めざるを得なかったという声もあり、希望するライフプランと現実の間にギャップが生まれやすい状況があると感じています。',
    ],
    existingSystems: [
      '子育て支援や保育に関する制度は、宇部市にもすでに存在しています。まずはこれらの制度が実際に使いやすいものになっているか、当事者の声を聞きながら確認し、必要な改善を検討していきます。',
    ],
    dataPoints: [
      {
        label: '子どもを持ちたい意向',
        value: '6割',
        survey: '令和6年7〜8月／15〜39歳市民',
        source: '宇部市人口ビジョン【改訂版】p.56',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/007/034/vision202503.pdf',
        note: '「既にこどもがいる場合も含む」という設問での回答です（すでに子どものいる人も含んだ数値）。',
      },
      {
        label: '子どもを持ちたいと思わない理由',
        value: '',
        stats: [
          { label: '育児の心理的・肉体的負担が増えるから', value: '6割台半ば', barPct: 65 },
          { label: '子育てや教育にお金がかかるから', value: '5割', barPct: 50 },
        ],
        survey: '同上（単一設問・複数回答）',
        source: '宇部市人口ビジョン【改訂版】p.56',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/007/034/vision202503.pdf',
      },
      {
        label: '合計特殊出生率',
        value: '1.43',
        survey: '令和5年（2023年）／宇部市',
        source: '宇部市人口ビジョン【改訂版】p.9',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/007/034/vision202503.pdf',
        note: '平成25年（2013年）の1.57をピークに低下。人口維持水準の目安は2.07。',
      },
      {
        label: '学童保育クラブ利用者アンケート',
        value: '',
        stats: [
          { label: '設問10「総合的な満足度」（満足＋やや満足）', value: '74%' },
          { label: '設問12「クラブは楽しいか」（児童本人の回答）', value: '77%' },
        ],
        survey: '令和6年度／市内30クラブ・回答1,116件（回答率47.1%）',
        source: '学童保育クラブ利用者アンケート結果（全体集計）',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/023/525/2024-zenntai.pdf',
        note: '設問10（保護者経由の総合的な満足度）と設問12（児童本人の回答）は別の設問です。回答者数はいずれも1,116人（未回答0件）で、同じグラフでは比較していません。',
      },
    ],
    issuesEvidence: {
      confirmed: [
        '15〜39歳市民の6割が「子どもを持ちたい」と考えている（既に子どもがいる回答者を含む）。「持ちたいと思わない」理由では心理的・肉体的負担、経済的負担が上位を占める。',
        '学童保育クラブの利用者アンケート（回答1,116人）では、総合的な満足度（満足＋やや満足）が74%だった。',
      ],
      considerations: [
        '負担感（心理的・経済的）の軽減が、子どもを持つ意向の実現を後押しする可能性がある。',
      ],
      analysisGaps: [
        '待機児童数は定義・実数とも今回確認できておらず掲載していない。ひとり親家庭のデータ、各種施策の費用対効果についても分析していない。',
      ],
    },
    sourceList: [
      { label: '宇部市人口ビジョン【改訂版】（令和7年3月）', url: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/007/034/vision202503.pdf', type: 'primary' },
      { label: '令和6年度学童保育クラブ利用者アンケート結果（全体集計）', url: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/023/525/2024-zenntai.pdf', type: 'primary' },
      { label: '宇部市こども計画（令和7年3月）', url: 'https://www.city.ube.yamaguchi.jp/_res/projects/default_project/_page_/001/023/097/ubeshikodomokeikaku.pdf', type: 'primary' },
    ],
  },
  {
    slug: 'civic',
    number: '04',
    emoji: '🏛️',
    name: '市民参加・行政改革',
    tagline: '見える・参加できる・改善し続ける市政へ。',
    image: '/images/policy-city.jpg',
    summary:
      '市政の情報をわかりやすく公開し、市民の声とデータを政策の検証・改善につなげる仕組みづくりに取り組みます。',
    target: 'すべての市民、地域団体、行政、地域企業など。',
    measures: [
      '予算・事業進捗・政策成果の見える化',
      '市民の声と対応状況の共有',
      'データと現場の声による政策の検証・改善',
    ],
    reason:
      'エンジニアやコミュニティ運営の仕事を通じて、情報を共有し、利用する人の声を聞きながら仕組みを改善することを大切にしてきました。市政でも、何が行われ、どんな成果があり、どう改善されるのかを市民が知り、意見を届けられることが大切だと考えています。技術やデータを目的ではなく手段として活用し、市民とともに改善を積み重ねる市政を目指します。',
    background: [
      'まちの未来を考えるうえで、市民一人ひとりの経験や暮らしの中で感じる課題は、大切な情報です。',
      '市民が意見を届けられることだけでなく、その意見がどのように検討され、行政の取り組みや政策にどう反映されたのかを確認できることも重要です。',
      'また、デジタル技術は、行政手続きの簡素化や情報公開、市民参加の機会を広げるための手段の一つです。デジタル化そのものを目的とせず、市民の利便性向上につなげるとともに、誰もが利用できる環境を整える必要があります。',
      '現場の声とデータに基づき、政策の成果や課題を検証し、改善し続ける市政を目指します。',
    ],
    initiatives: [
      {
        title: '幅広い世代の市民参加',
        desc: '年齢や生活環境にかかわらず、多様な市民が地域の課題について意見を届け、まちの未来づくりに関われる機会を広げます。',
        status: 'existing',
        statusNote: '若者会議、高校生議会',
      },
      {
        title: '予算・事業進捗・政策成果の可視化',
        desc: '市の予算が何に使われ、事業がどのように進み、どのような成果につながっているのかを、市民がわかりやすく確認できる環境を目指します。',
        status: 'existing',
        statusNote: '予算・決算の公開、議会会議録検索システム',
      },
      {
        title: '行政手続きのオンライン化・簡素化',
        desc: 'デジタル技術を活用して行政手続きをわかりやすく、利用しやすくし、市民と行政職員双方の負担軽減を目指します。',
        status: 'existing',
        statusNote: '宇部市DX推進計画（令和5〜8年度）、スマート申請',
      },
      {
        title: 'デジタルに不慣れな方への支援',
        desc: 'デジタル化によって誰かが取り残されることのないよう、利用方法の支援と、対面や電話などの選択肢の確保に取り組みます。',
        status: 'unconfirmed',
      },
      {
        title: '寄せられた意見と対応状況の共有',
        desc: '市民から寄せられた意見について、個人情報に配慮しながら、どのように検討され、対応や政策提案につながったのかを共有できる仕組みを目指します。',
        status: 'existing',
        statusNote: 'パブリックコメント制度（A〜D区分での回答を公表）',
        statusUrl: 'https://www.city.ube.yamaguchi.jp/shisei/kouhou/ikenchoushuu/1007973/index.html',
      },
      {
        title: 'データと現場の声による政策の検証・改善',
        desc: '政策の成果や課題をデータと市民の声から把握し、検証結果を公開しながら、継続的に改善する仕組みづくりに取り組みます。',
        status: 'unconfirmed',
      },
    ],
    challenges: [
      '行政の取り組みや情報が市民に届きにくい、意見を伝える機会が少ないと感じている方は少なくありません。特に若い世代にとって、行政や政治が「自分とは遠いもの」になりやすいことも課題だと感じています。',
      'デジタル化が進む一方で、その恩恵を受けられる人と受けられない人の差が生まれないようにすることも重要な視点です。',
    ],
    existingSystems: [
      '広聴活動やパブリックコメントなど、市民の声を聞く仕組みは宇部市にもすでにあります。まずはこうした既存の仕組みがどれだけ知られ、活用されているかを確認し、より参加しやすい形へと改善できないかを検討していきます。',
    ],
    dataPoints: [
      {
        label: '人口ビジョン改訂パブリックコメント',
        value: '意見提出0件',
        survey: '令和6年12月〜令和7年1月',
        source: '宇部市公式ウェブサイト（パブリックコメント実施結果）',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/shisei/kouhou/ikenchoushuu/1007973/1022091/1024261.html',
      },
      {
        label: '総合戦略改訂パブリックコメント',
        value: '意見提出1件',
        survey: '同上',
        source: '宇部市公式ウェブサイト（パブリックコメント実施結果）',
        sourceUrl: 'https://www.city.ube.yamaguchi.jp/shisei/kouhou/ikenchoushuu/1007973/1022091/1024261.html',
      },
    ],
    dataNote:
      'この数値は確認した2つの案件の実績です。宇部市のパブリックコメント制度全体や、市民参加の取り組み全体を評価するものではありません。',
    voice: [
      {
        quote:
          '宇部市専用の通貨を作ってはどうでしょうか？　条件はいろいろ必要でしょうが、多くの市民に毎月付与される。当然市内での経済活動でのみ使用可能とし、そのことによって市民になることへのインセンティブにもなるし、市外への人口流出をも防ぐ。財源については、様々な補助金の分をまとめてこの「宇部市専用通貨」に費やす、というのはどうでしょうか？',
        context: '第2期宇部市まち・ひと・しごと創生総合戦略（改訂素案）へのパブリックコメントより',
        response: 'いただいた御意見は、今後の施策検討の参考とさせていただきます。',
        responseLabel: '区分C：今後の参考とさせていただくもの',
      },
    ],
    issuesEvidence: {
      confirmed: [],
      considerations: [],
      analysisGaps: [
        '今回確認したのは2つの案件のみである。他の案件（都市計画道路見直し等、複数の実施結果が公開されている）の応募状況は確認しておらず、横断的な件数比較は行っていない。',
      ],
    },
    sourceList: [
      { label: '「宇部市人口ビジョン」及び「第2期宇部市まち・ひと・しごと創生総合戦略」改訂素案パブリックコメント実施結果', url: 'https://www.city.ube.yamaguchi.jp/shisei/kouhou/ikenchoushuu/1007973/1022091/1024261.html', type: 'primary' },
      { label: 'DX推進｜宇部市公式ウェブサイト', url: 'https://www.city.ube.yamaguchi.jp/shisei/keikaku/1021095/index.html', type: 'primary' },
      { label: '加古川市版Decidimについて', url: 'https://kakogawa.diycities.jp/pages/kakogawa-decidim?format=html&locale=ja', type: 'reference' },
    ],
  },
]

export function getPolicyBySlug(slug: string): Policy | undefined {
  return policies.find(p => p.slug === slug)
}
