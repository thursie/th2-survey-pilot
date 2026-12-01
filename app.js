(function(){
'use strict';
var cfg = window.TH2_CONFIG;
var rand = window.TH2_RANDOM;
var $ = function(id){ return document.getElementById(id); };
var key = 'th2-assignment-' + ((cfg && cfg.studyKey) || 'invalid');
var prefix = (cfg && cfg.dataMode === 'LIVE') ? 'LIVE-' : 'TEST-';
var idRe = new RegExp('^' + prefix + '[PN]-[a-f0-9-]{32,36}$', 'i');

function showOnly(name){
['stateOpen','stateNotOpen','stateClosed','stateError'].forEach(function(id){ $(id).hidden = (id !== name); });
$('note').hidden = (name !== 'stateOpen');
}
function getStored(){
try {
var obj = JSON.parse(localStorage.getItem(key) || 'null');
return obj && rand.ARMS.indexOf(obj.arm) >= 0 && idRe.test(obj.participantId || '') && isFinite(Date.parse(obj.assignedAt)) ? obj : null;
} catch(e){ return null; }
}
function store(a){
try {
var s = JSON.stringify(a);
localStorage.setItem(key, s);
return localStorage.getItem(key) === s;
} catch(e){ return false; }
}
// Trình duyệt cũ không có randomUUID: dùng crypto.getRandomValues (128 bit).
function makeId(){
var hex;
if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
hex = crypto.randomUUID();
} else if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
var b = new Uint8Array(16); crypto.getRandomValues(b);
hex = Array.prototype.map.call(b, function(x){ return ('0' + x.toString(16)).slice(-2); }).join('');
} else {
throw new Error('no-crypto');
}
return prefix + 'P-' + hex;
}
function fillAbout(){
var t = (cfg && cfg.text) || {};
var box = $('about');
box.textContent = '';
['organization','contact'].forEach(function(k){
if (typeof t[k] === 'string' && t[k].trim()) {
var p = document.createElement('p');
p.textContent = t[k].trim();
box.appendChild(p);
}
});
box.hidden = !box.firstChild;
}
function openSurvey(){
var button = $('startButton');
button.disabled = true;
try {
var a = getStored();
if (!a) {
a = { arm: rand.drawArm(typeof crypto === 'undefined' ? null : crypto), participantId: makeId(), assignedAt: new Date().toISOString() };
// Nếu bộ nhớ bị chặn: vẫn cho làm tiếp, đánh dấu bằng tiền tố N (nhóm không được ghi nhớ).
if (!store(a)) a.participantId = prefix + 'N-' + a.participantId.slice(prefix.length + 2);
}
var url = rand.makeFormUrl(cfg, a);
$('surveyLink').href = url;
$('redirectNote').hidden = false;
window.location.assign(url);
} catch(err){
button.disabled = false;
showOnly('stateError');
}
}

try {
if (!cfg || !rand) throw new Error('config');
rand.validateConfig(cfg);
if (cfg.status === 'OPEN') {
fillAbout();
showOnly('stateOpen');
$('startButton').addEventListener('click', function(e){ e.preventDefault(); openSurvey(); });
} else if (cfg.status === 'CLOSED') {
showOnly('stateClosed');
} else {
showOnly('stateNotOpen');
}
} catch(err){
showOnly('stateError');
}
})();
