/** index.html with this page's tags. url = null: no canonical / og:url. */
export declare function pageHtml(base: string, page: {
    title: string;
    description: string;
    url: string | null;
}): string;
export interface Flags {
    voice: boolean;
    volunteer: boolean;
    issues: boolean;
}
export declare function writePages(outDir: string, flags: Flags): string[];
