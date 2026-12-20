/**
 * 「応援する」ページ (/support) の文言。指示書 2026-12-17「応援する」ページの新設
 * の指定どおり。リーフレットの QR コードはこのページを指すので、寄附の受付方法
 * などが変わったときは、このファイルだけを書き換えれば済むようにしている。
 */
export declare const supportPage: {
    en: string;
    title: string;
    message: string;
    lead: string[];
};
export declare const supportMembership: {
    title: string;
    body: string[];
    cta: string;
};
export type DonationLink = {
    label: string;
    href: string;
};
export type DonationFaq = {
    q: string;
    a: string;
};
/**
 * 寄附の案内。status が 'preparing' のあいだは準備中の案内だけを表示し、
 * 下の項目は使わない。受付を始めるときは status を 'open' にして、
 * 決まった項目だけを埋める（空の項目は表示されない）。
 */
export type Donation = {
    status: 'preparing' | 'open';
    title: string;
    body: string;
    preparing: {
        label: string;
        text: string;
    };
    /** 寄附金の活用目的 */
    purpose?: string[];
    /** 寄附の受付方法 */
    methods?: string[];
    /** 寄附に関する注意事項・法令上の制限 */
    notes?: string[];
    /** 寄附者情報の取り扱い */
    privacy?: string[];
    /** 寄附申し込みフォーム */
    form?: DonationLink;
    /** よくある質問 */
    faq?: DonationFaq[];
};
export declare const donation: Donation;
export declare const supportShare: {
    title: string;
    body: string[];
};
export declare const supportOthers: {
    title: string;
    join: {
        title: string;
        text: string;
        cta: string;
    };
    voice: {
        title: string;
        text: string;
        cta: string;
    };
};
