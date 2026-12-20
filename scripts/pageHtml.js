var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
/**
 * Build step: one HTML file per page, each with its own <title>,
 * description, canonical URL and OGP/Twitter tags, plus sitemap.xml and
 * robots.txt. Called from vite.config.ts after the bundle is written.
 *
 * Output (served by the rewrites in vercel.json):
 *   index.html               '/' (home)
 *   p/<page>.html            '/vision', '/research', …
 *   p/policy/<slug>.html     '/policy/education', …
 *   p/app.html               '/events/<slug>', '/reports/<slug>', '/issues/<id>':
 *                            site-wide tags, no canonical or og:url, so these
 *                            pages are not mistaken for copies of the top page.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { homeMeta, pageTitle, policies, policyMeta, SITE_URL, staticPages, } from '../src/data/pageMeta';
var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
function setMeta(html, attr, key, value) {
    var re = new RegExp("\\s*<meta ".concat(attr, "=\"").concat(key, "\" content=\"[^\"]*\" />"));
    if (!re.test(html))
        throw new Error("index.html has no <meta ".concat(attr, "=\"").concat(key, "\">"));
    return html.replace(re, value === null ? '' : "\n    <meta ".concat(attr, "=\"").concat(key, "\" content=\"").concat(esc(value), "\" />"));
}
/** index.html with this page's tags. url = null: no canonical / og:url. */
export function pageHtml(base, page) {
    var html = base.replace(/<title>[^<]*<\/title>/, "<title>".concat(esc(page.title), "</title>"));
    html = setMeta(html, 'name', 'description', page.description);
    html = setMeta(html, 'property', 'og:title', page.title);
    html = setMeta(html, 'property', 'og:description', page.description);
    html = setMeta(html, 'property', 'og:url', page.url);
    html = setMeta(html, 'name', 'twitter:title', page.title);
    html = setMeta(html, 'name', 'twitter:description', page.description);
    if (page.url)
        html = html.replace('</head>', "  <link rel=\"canonical\" href=\"".concat(esc(page.url), "\" />\n  </head>"));
    return html;
}
export function writePages(outDir, flags) {
    var base = readFileSync(join(outDir, 'index.html'), 'utf8');
    var write = function (file, html) {
        mkdirSync(dirname(join(outDir, file)), { recursive: true });
        writeFileSync(join(outDir, file), html);
    };
    var urls = ["".concat(SITE_URL, "/")];
    write('p/app.html', pageHtml(base, __assign(__assign({}, homeMeta), { url: null })));
    write('index.html', pageHtml(base, __assign(__assign({}, homeMeta), { url: "".concat(SITE_URL, "/") })));
    for (var _i = 0, _a = Object.entries(staticPages); _i < _a.length; _i++) {
        var _b = _a[_i], name_1 = _b[0], meta = _b[1];
        var url = "".concat(SITE_URL, "/").concat(name_1);
        write("p/".concat(name_1, ".html"), pageHtml(base, { title: pageTitle(meta.title), description: meta.description, url: url }));
        if (!meta.flag || flags[meta.flag])
            urls.push(url);
    }
    for (var _c = 0, policies_1 = policies; _c < policies_1.length; _c++) {
        var policy = policies_1[_c];
        var meta = policyMeta(policy);
        var url = "".concat(SITE_URL, "/policy/").concat(policy.slug);
        write("p/policy/".concat(policy.slug, ".html"), pageHtml(base, { title: pageTitle(meta.title), description: meta.description, url: url }));
        urls.push(url);
    }
    write('sitemap.xml', "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n".concat(urls
        .map(function (u) { return "  <url><loc>".concat(esc(u), "</loc></url>"); })
        .join('\n'), "\n</urlset>\n"));
    write('robots.txt', "User-agent: *\nDisallow: /admin\nDisallow: /api/\nDisallow: /p/\n\nSitemap: ".concat(SITE_URL, "/sitemap.xml\n"));
    return urls;
}
