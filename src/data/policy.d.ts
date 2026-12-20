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
export type ActionStatus = 'existing' | 'unconfirmed';
export interface PolicyInitiative {
    /** 重点的に取り組むテーマ — wording fixed by the 2026-12-17 leaflet definition */
    title: string;
    /** Theme description — fixed wording from the 2026-12-17 follow-up (all 24 themes) */
    desc: string;
    status: ActionStatus;
    /** Named related program(s)/system(s), shown only when status === 'existing' */
    statusNote?: string;
    /** Official page for the program named in statusNote — only when a single, verified match exists */
    statusUrl?: string;
}
export interface DataBreakdown {
    label: string;
    value: string;
    /** 0-100. Only set when this row is safe to visualize as a simple bar (see DataPoint.chartable). */
    barPct?: number;
}
export interface DataStat {
    /** Short qualifier for this specific number (e.g. "小学校", "令和8年度採択件数") */
    label: string;
    /** The number itself, exactly as confirmed against the primary source */
    value: string;
    /**
     * 0-100. Only set when this stat is a percentage on a confirmed, stated
     * base that is safe to show as a bar alongside the other `stats` entries
     * of the same DataPoint (i.e. they all answer the same question).
     */
    barPct?: number;
}
export interface DataPoint {
    label: string;
    /**
     * The primary hero number(s) for this card, rendered large and in pink.
     * Use more than one entry only when the numbers share the same
     * question/context and are being intentionally grouped (e.g. a funnel, or
     * a 小学校／中学校 split of the same measure) — never group numbers from
     * different questions or denominators here.
     */
    stats?: DataStat[];
    /** Fallback single hero value/phrase when `stats` isn't used. */
    value: string;
    /**
     * True when `value` is a qualitative finding (e.g. "most common answer"),
     * not a number — rendered as a bold highlighted statement rather than a
     * giant hero figure.
     */
    highlight?: boolean;
    /** Short, already-confirmed plain-language explanation of what the number means. */
    description?: string;
    /** 調査年・対象（例："令和6年7月／市内高校生"） */
    survey: string;
    /** 出典表記（例："宇部市人口ビジョン【改訂版】p.31"） */
    source: string;
    sourceUrl?: string;
    breakdown?: DataBreakdown[];
    /**
     * Only true when every breakdown row answers the same question with a
     * confirmed, shared base — safe to render as comparable bars. Rows from
     * different questions or denominators must NOT be charted together.
     */
    chartable?: boolean;
    /** Extra caveat shown directly under this one card */
    note?: string;
}
export interface VoiceQuote {
    quote: string;
    context: string;
    response?: string;
    responseLabel?: string;
}
export interface PolicyIssues {
    confirmed: string[];
    considerations: string[];
    analysisGaps: string[];
}
export interface SourceItem {
    label: string;
    url?: string;
    type: 'primary' | 'report' | 'reference';
}
export interface Policy {
    slug: string;
    number: string;
    emoji: string;
    name: string;
    tagline: string;
    image: string;
    /** Policy body text (2026-12-17 leaflet definition, fixed wording) */
    summary: string;
    /** 対象 (2026-12-17 leaflet definition, fixed wording) */
    target: string;
    /** Leaflet short form of the themes, same order as `initiatives` */
    leafletThemes: string[];
    background: string[];
    initiatives: PolicyInitiative[];
    challenges: string[];
    existingSystems: string[];
    /** DATA section — confirmed statistics only */
    dataPoints?: DataPoint[];
    dataNote?: string;
    /** VOICE section — omitted entirely when empty (no individually-attributable opinion found) */
    voice?: VoiceQuote[];
    /** Evidence-labeled findings shown alongside (not replacing) the existing challenges/existingSystems prose */
    issuesEvidence?: PolicyIssues;
    sourceList?: SourceItem[];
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
export declare const policyDefinitionUpdated = "2026-12-17";
/** Shown under the themes on every policy view (fixed wording, 2026-12-17). */
export declare const themesNote = "\u3053\u308C\u3089\u306F\u3001\u76EE\u6307\u3059\u672A\u6765\u306E\u5B9F\u73FE\u306B\u5411\u3051\u3066\u91CD\u70B9\u7684\u306B\u53D6\u308A\u7D44\u3080\u30C6\u30FC\u30DE\u3067\u3059\u3002\u65E2\u5B58\u306E\u5236\u5EA6\u3084\u53D6\u308A\u7D44\u307F\u3001\u5E02\u6C11\u306E\u58F0\u3001\u30C7\u30FC\u30BF\u306A\u3069\u3092\u3082\u3068\u306B\u8ABF\u67FB\u30FB\u691C\u8A0E\u3092\u9032\u3081\u3001\u5177\u4F53\u7684\u306A\u653F\u7B56\u63D0\u6848\u306B\u3064\u306A\u3052\u3066\u3044\u304D\u307E\u3059\u3002";
/** Lead for 市政への基本姿勢 (fixed wording, 2026-12-17). */
export declare const civicStanceLead = "\u898B\u3048\u308B\u30FB\u53C2\u52A0\u3067\u304D\u308B\u30FB\u6539\u5584\u3057\u7D9A\u3051\u308B\u3002\u3053\u306E3\u3064\u306F\u3001\u3059\u3079\u3066\u306E\u653F\u7B56\u306B\u5171\u901A\u3059\u308B\u5E02\u653F\u3078\u306E\u57FA\u672C\u59FF\u52E2\u3067\u3059\u3002";
/** 市政への基本姿勢 — supports all four policies, not only 04. */
export declare const civicStance: {
    title: string;
    text: string;
}[];
export declare const policies: Policy[];
export declare function getPolicyBySlug(slug: string): Policy | undefined;
