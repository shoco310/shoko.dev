var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __asyncValues = (this && this.__asyncValues) || function (o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
};
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
/**
 * Dev only: serve the Vercel Functions in api/ from the Vite dev server so
 * `npm run dev` works without the Vercel CLI. Each api/<name>.ts module's
 * exported POST/GET handler receives a Web Request, exactly as on Vercel.
 */
function devApi() {
    return {
        name: 'dev-vercel-api',
        apply: 'serve',
        configureServer: function (server) {
            var _this = this;
            server.middlewares.use(function (req, res, next) { return __awaiter(_this, void 0, void 0, function () {
                var match, mod, handler, chunks, chunk, e_1_1, headers, _i, _a, _b, k, v, request, response, _c, _d, _e, _f, e_2;
                var _g, req_1, req_1_1;
                var _h, e_1, _j, _k;
                var _l, _m, _o;
                return __generator(this, function (_p) {
                    switch (_p.label) {
                        case 0:
                            match = (_l = req.url) === null || _l === void 0 ? void 0 : _l.match(/^\/api\/([a-z0-9-]+)(?:\?.*)?$/);
                            if (!match)
                                return [2 /*return*/, next()];
                            _p.label = 1;
                        case 1:
                            _p.trys.push([1, 17, , 18]);
                            return [4 /*yield*/, server.ssrLoadModule("/api/".concat(match[1], ".ts"))];
                        case 2:
                            mod = _p.sent();
                            handler = mod[(_m = req.method) !== null && _m !== void 0 ? _m : 'GET'];
                            if (typeof handler !== 'function') {
                                res.statusCode = 405;
                                return [2 /*return*/, res.end()];
                            }
                            chunks = [];
                            _p.label = 3;
                        case 3:
                            _p.trys.push([3, 8, 9, 14]);
                            _g = true, req_1 = __asyncValues(req);
                            _p.label = 4;
                        case 4: return [4 /*yield*/, req_1.next()];
                        case 5:
                            if (!(req_1_1 = _p.sent(), _h = req_1_1.done, !_h)) return [3 /*break*/, 7];
                            _k = req_1_1.value;
                            _g = false;
                            chunk = _k;
                            chunks.push(chunk);
                            _p.label = 6;
                        case 6:
                            _g = true;
                            return [3 /*break*/, 4];
                        case 7: return [3 /*break*/, 14];
                        case 8:
                            e_1_1 = _p.sent();
                            e_1 = { error: e_1_1 };
                            return [3 /*break*/, 14];
                        case 9:
                            _p.trys.push([9, , 12, 13]);
                            if (!(!_g && !_h && (_j = req_1.return))) return [3 /*break*/, 11];
                            return [4 /*yield*/, _j.call(req_1)];
                        case 10:
                            _p.sent();
                            _p.label = 11;
                        case 11: return [3 /*break*/, 13];
                        case 12:
                            if (e_1) throw e_1.error;
                            return [7 /*endfinally*/];
                        case 13: return [7 /*endfinally*/];
                        case 14:
                            headers = new Headers();
                            for (_i = 0, _a = Object.entries(req.headers); _i < _a.length; _i++) {
                                _b = _a[_i], k = _b[0], v = _b[1];
                                if (typeof v === 'string')
                                    headers.set(k, v);
                            }
                            headers.set('x-forwarded-for', (_o = req.socket.remoteAddress) !== null && _o !== void 0 ? _o : '127.0.0.1');
                            request = new Request("http://".concat(req.headers.host).concat(req.url), {
                                method: req.method,
                                headers: headers,
                                body: req.method === 'GET' || req.method === 'HEAD' ? undefined : Buffer.concat(chunks),
                            });
                            return [4 /*yield*/, handler(request)];
                        case 15:
                            response = _p.sent();
                            res.statusCode = response.status;
                            response.headers.forEach(function (value, key) { return res.setHeader(key, value); });
                            _d = (_c = res).end;
                            _f = (_e = Buffer).from;
                            return [4 /*yield*/, response.arrayBuffer()];
                        case 16:
                            _d.apply(_c, [_f.apply(_e, [_p.sent()])]);
                            return [3 /*break*/, 18];
                        case 17:
                            e_2 = _p.sent();
                            server.config.logger.error("[dev-api] ".concat(e_2.message));
                            res.statusCode = 500;
                            res.end();
                            return [3 /*break*/, 18];
                        case 18: return [2 /*return*/];
                    }
                });
            }); });
        },
    };
}
export default defineConfig(function (_a) {
    var mode = _a.mode;
    // Expose server-only variables (no VITE_ prefix) to the dev API handlers.
    Object.assign(process.env, loadEnv(mode, process.cwd(), ''));
    return {
        plugins: [react(), devApi()],
        build: {
            rollupOptions: {
                input: {
                    main: resolve(__dirname, 'index.html'),
                    admin: resolve(__dirname, 'admin.html'),
                },
            },
        },
    };
});
