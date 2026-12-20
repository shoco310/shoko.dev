/**
 * V2MOM 2027, transcribed from the manuscript 「さとうしょうこ V2MOM 2027｜
 * 理念・重点政策・成果指標（草案）」 (Notion, 政策・V2MOM草案 v1.0).
 *
 * Copy the manuscript's wording only — do not add to it or reword it here.
 * Additions on 2026-11-21 (Methods descriptions, principles, Measures
 * candidates) are the operator's own wording from the 改修指示書.
 * Not published on purpose (decided 2026-11-20): 実行ロードマップ（案）,
 * 政策調査・確認事項（未完了）, and links to internal Notion pages.
 *
 * Measures: targets are provisional. Never put a number in `actual` unless
 * it has really been counted; leave it null to show 「集計準備中」.
 */
export declare const v2momMeta: {
    version: string;
    /** Date of the manuscript version (YYYY-MM-DD) */
    updated: string;
};
export declare const vision: {
    title: string;
    subtitle: string;
    /** Vision text shared with the leaflet (2026-12-17), fixed wording */
    lead: string[];
    core: string;
    body: string;
    /** Stated plainly at the top of the page (leaflet wording, 2026-12-17). */
    emphasis: string;
};
export interface Value {
    verb: string;
    title: string;
    /** Leaflet wording (2026-12-17): the aim, then what it means */
    body: string;
    detail: string;
    question: string;
}
export declare const values: Value[];
/** 横断する行動原則: name, a short bold message, and the explanation. */
export declare const principles: {
    title: string;
    lead: string;
    body: string;
}[];
export declare const process: string[];
export declare const obstacles: {
    name: string;
    response: string;
}[];
export declare const measureLayers: {
    name: string;
    body: string;
}[];
export interface Measure {
    label: string;
    target: string;
    /** Counted result. null until really counted — the page then shows 「集計準備中」. */
    actual: string | null;
    /** Date the actual was counted (YYYY-MM-DD) */
    countedAt: string | null;
}
export declare const measuresPeriod = "2027\u5E744\u6708\u4EE5\u964D\u306E12\u304B\u6708\u3092\u60F3\u5B9A\u30FB\u672A\u78BA\u5B9A";
export declare const measures: Measure[];
export declare const measuresNote = "\u203B\u4E0A\u8A18\u306F\u672C\u4EBA\u6D3B\u52D5\u306E\u66AB\u5B9A\u76EE\u6A19\u6848\u3067\u3042\u308A\u3001\u5E02\u306E\u4E8B\u696D\u6210\u679C\u3092\u4FDD\u8A3C\u3059\u308B\u3082\u306E\u3067\u306F\u306A\u3044\u30022027\u5E744\u6708\u3092\u76EE\u5B89\u306B\u5B9F\u7E3E\u30FB\u57FA\u6E96\u5024\u30FB\u7A3C\u50CD\u30FB\u904B\u7528\u65B9\u6CD5\u3092\u78BA\u8A8D\u3057\u3066\u76EE\u6A19\u5024\u3092\u78BA\u5B9A\u3059\u308B\u3002";
export declare const voiceDefinition: string[];
export declare const fieldIndicators: {
    slug: string;
    field: string;
    body: string;
}[];
/**
 * Indicators being considered for the 市政への基本姿勢 (transparency,
 * participation, data). No targets yet: they are set only after the
 * definition and measurement method are settled.
 */
export declare const measureCandidates: {
    layer: 'Output' | 'Outcome' | 'Impact';
    label: string;
}[];
