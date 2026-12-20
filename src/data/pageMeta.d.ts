/**
 * Title and description of each page, for the browser tab, search engines
 * and SNS previews (OGP). Used by App.tsx at runtime and by the build
 * (vite.config.ts → scripts/pageHtml.ts), which writes one HTML file per
 * page with these in <head>, plus sitemap.xml.
 *
 * Descriptions reuse text the pages already show (leads, taglines, the
 * first paragraph of each policy) — nothing here should say more than the
 * page itself. Pure data: no import.meta, so the build can import it.
 */
import { policies, type Policy } from './policy';
export declare const SITE_NAME = "\u3055\u3068\u3046\u3057\u3087\u3046\u3053";
export declare const SITE_URL = "https://shoko.dev";
export declare const SITE_TITLE = "\u3055\u3068\u3046\u3057\u3087\u3046\u3053 | \u8AB0\u3082\u304C\u6311\u6226\u3067\u304D\u308B\u5B87\u90E8\u3078";
export type StaticPageName = 'profile' | 'vision' | 'policies' | 'research' | 'data' | 'activity' | 'about' | 'privacy' | 'voice' | 'join' | 'support' | 'issues' | 'changes' | 'events';
export interface PageMeta {
    /** Shown before ' | さとうしょうこ' */
    title: string;
    description: string;
    /** Page behind a feature flag: left out of the sitemap when it is off. */
    flag?: 'voice' | 'volunteer' | 'issues';
}
export declare const staticPages: Record<StaticPageName, PageMeta>;
export declare const homeMeta: {
    title: string;
    description: string;
};
export declare function policyMeta(policy: Policy): PageMeta;
export declare function pageTitle(title: string): string;
export { policies };
