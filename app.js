(function(){
'use strict';
const cfg = window.TH2_CONFIG;
const rand = window.TH2_RANDOM;
const button = document.getElementById('startButton');
const message = document.getElementById('message');
const result = document.getElementById('result');
const surveyLink = document.getElementById('surveyLink');
const key = 'th2-assignment-' + (cfg && cfg.studyKey || 'invalid');
let configOkay = false;

function show(text){ message.textContent = text; }
function getStored() {
try {
const obj = JSON.parse(localStorage.getItem(key) || 'null');
return obj && rand.ARMS.includes(obj.arm) && /^TEST-[PN]-[a-f0-9-]{32,36}$/i.test(obj.participantId || '') && Number.isFinite(Date.parse(obj.assignedAt)) ? obj : null;
} catch(e){ return null; }
}
function store(assignment){
try {
const serialized = JSON.stringify(assignment);
localStorage.setItem(key, serialized);
return localStorage.getItem(key) === serialized;
} catch(e){ return false; }
}
// Trình duyệt cũ không có randomUUID: dùng crypto.getRandomValues (128 bit) thay vì chặn người tham gia.
function makeId(prefix){
let hex;
if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
hex = crypto.randomUUID();
} else if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
const b = new Uint8Array(16); crypto.getRandomValues(b);
hex = Array.from(b, function(x){ return x.toString(16).padStart(2,'0'); }).join('');
} else {
throw new Error('Trình duyệt không hỗ trợ sinh số ngẫu nhiên an toàn.');
}
return prefix + hex;
}
function openAssigned(assignment) {
const url = rand.makeFormUrl(cfg, assignment);
surveyLink.href = url;
result.hidden = false;
const lost = assignment.participantId.startsWith('TEST-N-');
show(lost ? 'Không lưu được lượt này trên trình duyệt. Mã được đánh dấu TEST-N-; mở lại có thể nhận nhóm khác.' : 'Lượt TEST đã được ghi nhớ trên trình duyệt này.');
button.disabled = true;
if (cfg.autoRedirect === true) {
window.location.assign(url);
}
}

try {
if (cfg && cfg.launchEnabled === true && cfg.mode === 'PILOT' && cfg.dataMode === 'TEST') {
rand.validateConfig(cfg);
configOkay = true;
button.disabled = false;
} else {
show('Chưa bật chế độ thử nghiệm. Không thể tiếp tục.');
}
} catch(err){ show('Cấu hình lỗi: ' + err.message); }

button.addEventListener('click', function(event){
event.preventDefault();
if (!configOkay) return;
try {
const prior = getStored();
if (prior) { openAssigned(prior); return; }
const assignment = {
arm: rand.drawArm(typeof crypto === 'undefined' ? null : crypto),
participantId: makeId('TEST-P-'),
assignedAt: new Date().toISOString()
};
// Nếu trình duyệt chặn bộ nhớ, vẫn cho làm tiếp nhưng đổi tiền tố thành TEST-N- (nhóm không được ghi nhớ).
if (!store(assignment)) assignment.participantId = 'TEST-N-' + assignment.participantId.slice(7);
openAssigned(assignment);
} catch(err){ show('Không thể chuẩn bị bảng hỏi: ' + err.message); }
});
})();
