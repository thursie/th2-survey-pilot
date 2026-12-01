/* TH2 gateway (random.js). Hai nhóm RS, tỷ lệ 1:1 theo xác suất (Bernoulli 0,5). Logic kiểm thử được bằng Node. Không ghi dữ liệu lên server. */
(function (root, factory) {
'use strict';
const moduleValue = factory();
if (typeof module !== 'undefined' && module.exports) module.exports = moduleValue;
root.TH2_RANDOM = moduleValue;
})(typeof window !== 'undefined' ? window : globalThis, function () {
'use strict';
const ARMS = Object.freeze(['HUMAN', 'AI']);
const STATUSES = Object.freeze(['NOT_OPEN', 'OPEN', 'CLOSED']);
const RS_CODE = Object.freeze({ HUMAN: 0, AI: 1 });
const FIELD_KEYS = Object.freeze(['runId', 'rsAssign', 'mode', 'formVersion']);
const ENTRY_RE = /^entry\.\d+$/;

function drawArm(cryptoAPI) {
if (!cryptoAPI || typeof cryptoAPI.getRandomValues !== 'function') {
throw new Error('Trình duyệt không hỗ trợ sinh số ngẫu nhiên an toàn.');
}
const a = new Uint32Array(1);
cryptoAPI.getRandomValues(a);
return ARMS[a[0] & 1]; // 2 chia hết 2^32: không có sai lệch modulo.
}

function validateConfig(config) {
if (!config || !/^[A-Za-z0-9_-]{4,64}$/.test(config.studyKey || '')) {
throw new Error('studyKey không hợp lệ.');
}
if (config.mode !== 'PILOT' && config.mode !== 'PRODUCTION') {
throw new Error('mode phải là PILOT hoặc PRODUCTION.');
}
if (config.dataMode !== 'TEST' && config.dataMode !== 'LIVE') {
throw new Error('dataMode phải là TEST hoặc LIVE.');
}
if (!STATUSES.includes(config.status)) {
throw new Error('status phải là NOT_OPEN, OPEN hoặc CLOSED.');
}
// Quy tắc an toàn: PRODUCTION chỉ đi với LIVE và ngược lại; không bao giờ mở (OPEN) khi dataMode không phải LIVE ở PRODUCTION.
if (config.mode === 'PRODUCTION' && config.dataMode !== 'LIVE') {
throw new Error('PRODUCTION yêu cầu dataMode = LIVE (không mở/không chuẩn bị mở khi đang là TEST).');
}
if (config.dataMode === 'LIVE' && config.mode !== 'PRODUCTION') {
throw new Error('dataMode = LIVE chỉ hợp lệ khi mode = PRODUCTION.');
}
if (config.mode === 'PRODUCTION') {
if (!/^\d+\.\d+\.\d+$/.test(config.version || '')) throw new Error('PRODUCTION cần version dạng X.Y.Z, không có hậu tố DEV/TEST.');
if (!/^TH2-PROD-[A-Za-z0-9_-]{1,52}$/.test(config.studyKey || '') || /TEST|PILOT|DEV/i.test(config.studyKey)) throw new Error('PRODUCTION cần studyKey bắt đầu bằng TH2-PROD- và không chứa TEST/PILOT/DEV.');
}
if (config.status === 'OPEN' && config.mode === 'PRODUCTION' && config.dataMode !== 'LIVE') {
throw new Error('Từ chối mở: status OPEN nhưng dataMode không phải LIVE.');
}
const t = config.text || {};
for (const k of ['organization', 'contact']) {
if (t[k] !== undefined && (typeof t[k] !== 'string' || t[k].length > 300)) throw new Error('text.' + k + ' không hợp lệ.');
}
if (!/^[A-Za-z0-9._-]{1,32}$/.test(config.version || '')) {
throw new Error('version không hợp lệ.');
}
const uniqueUrls = new Set();
const uniqueIds = new Set();
for (const arm of ARMS) {
const item = config.forms && config.forms[arm];
if (!item || !item.url) throw new Error('Chưa điền link Form cho nhóm ' + arm + '.');
let url;
try { url = new URL(item.url); } catch (e) { throw new Error('Link Form của ' + arm + ' không hợp lệ.'); }
if (url.protocol !== 'https:' || url.hostname !== 'docs.google.com' || !/^\/forms\/d\/e\/[^/]+\/viewform\/?$/.test(url.pathname)) {
throw new Error('Form ' + arm + ' cần URL đầy đủ dạng https://docs.google.com/forms/d/e/.../viewform.');
}
const canonical = url.origin + url.pathname;
if (uniqueUrls.has(canonical)) throw new Error('Hai nhóm đang dùng cùng một Form: ' + arm + '.');
uniqueUrls.add(canonical);
const fields = item.fields || {};
for (const k of FIELD_KEYS) {
if (!ENTRY_RE.test(fields[k] || '')) throw new Error('Cần đủ bốn entry ID kỹ thuật của ' + arm + '.');
}
const ids = FIELD_KEYS.map(k => fields[k]);
if (new Set(ids).size !== ids.length) throw new Error('Các trường prefill của ' + arm + ' bị trùng entry ID.');
ids.forEach(x => uniqueIds.add(x));
}
return true;
}

function makeFormUrl(config, assignment) {
validateConfig(config);
if (!assignment || !ARMS.includes(assignment.arm)) throw new Error('Nhóm không hợp lệ.');
const item = config.forms[assignment.arm];
const u = new URL(item.url);
const values = {
runId: assignment.participantId,
rsAssign: String(RS_CODE[assignment.arm]),
mode: config.dataMode,
formVersion: config.version
};
for (const k of FIELD_KEYS) u.searchParams.set(item.fields[k], values[k]);
return u.href;
}

return { ARMS, STATUSES, RS_CODE, FIELD_KEYS, drawArm, validateConfig, makeFormUrl };
});
