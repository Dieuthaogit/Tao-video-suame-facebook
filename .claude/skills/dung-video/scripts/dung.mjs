#!/usr/bin/env node
// Dựng video trên máy có Node, Playwright và ffmpeg (Claude trên mây). Trên Windows của chị dùng dung.ps1.
// Xem thử:  node dung.mjs --canh canh.js --anh anh.jpg --loi loi.json --xem to-xem.png
// Dựng:     node dung.mjs --canh canh.js --anh anh.jpg --loi loi.json --ra video.mp4 [--bit 1000k]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import {spawn} from 'node:child_process'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module'; import {parseArgs} from 'node:util';
const {chromium} = createRequire(import.meta.url)('playwright');
const {values: a} = parseArgs({options: Object.fromEntries(['canh','anh','loi','xem','ra','bit'].map(k => [k, {type: 'string'}]))});
const dung = m => { console.error('DỪNG: ' + m); process.exit(1); };
if (!a.canh || !a.anh || !a.loi || !(a.xem || a.ra)) dung('cần --canh, --anh, --loi và --xem hoặc --ra');
for (const t of [a.canh, a.anh, a.loi]) if (!fs.existsSync(t)) dung('không thấy tệp ' + t);
const goc = path.dirname(fileURLToPath(import.meta.url));
const loai = {'.js': 'text/javascript; charset=utf-8', '.jpg': 'image/jpeg', '.html': 'text/html; charset=utf-8'};
let ghep, n = 0, xong; const cho = new Promise(r => xong = r); const nhac = a.ra && a.ra + '.wav';
const than = async q => { const k = []; for await (const x of q) k.push(x); return Buffer.concat(k); };
const may = http.createServer(async (q, r) => {
  const u = new URL(q.url, 'http://x').pathname;
  if (q.method === 'POST') {
    const b = await than(q);
    if (u === '/am') {
      fs.writeFileSync(nhac, b);
      ghep = spawn('ffmpeg', ['-y','-v','error','-f','mjpeg','-framerate','30','-i','-','-i',nhac,'-vf','scale=in_range=full:out_range=tv,format=yuv420p','-c:v','libx264','-preset','medium','-b:v',a.bit || '1000k','-maxrate','4M','-bufsize','6M','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',a.ra], {stdio: ['pipe','inherit','inherit']});
    } else if (u === '/khung') { n++; if (!ghep.stdin.write(b)) await new Promise(x => ghep.stdin.once('drain', x)); }
    else if (u === '/xong') { ghep.stdin.end(); ghep.once('close', m => xong([m, JSON.parse(b)])); }
    return r.end();
  }
  const f = u === '/canh.js' ? a.canh : u === '/anh-chi-thao.jpg' ? a.anh : path.join(goc, path.basename(u));
  if (!fs.existsSync(f)) { r.statusCode = 404; return r.end(); }
  r.setHeader('content-type', loai[path.extname(f)] || 'application/octet-stream'); r.end(fs.readFileSync(f));
});
await new Promise(r => may.listen(0, '127.0.0.1', r));
const td = await chromium.launch(); const trang = await td.newPage();
trang.on('pageerror', e => dung('lỗi trong cảnh: ' + e.message));
const url = `http://127.0.0.1:${may.address().port}/dung.html`;
const tat = async m => { await td.close(); may.close(); process.exit(m); };

// Chữ trên video phải đúng từng từ với lời chị đã duyệt.
await trang.goto(url); await trang.waitForFunction('typeof tong!=="undefined"&&tong>0');
const canh = await trang.evaluate('CANH.filter(s=>!s.ket).map(s=>({so:s.so,to:!!s.to,tieu:s.tieu.join(" "),loi:s.loi.join(" "),nhan:s.tieu[0]}))');
let L = JSON.parse(fs.readFileSync(a.loi, 'utf8')); if (Array.isArray(L)) dung('--loi chỉ nhận 1 lời, tách riêng lời của video này');
const w = s => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []).join(' ');
const dem = ['Một', 'Hai', 'Ba', 'Bốn'], y = canh.filter(s => s.so), khac = canh.filter(s => !s.so && !s.to), lech = [];
const so = (ten, hinh, duyet) => { if (w(hinh) !== w(duyet)) lech.push(`${ten}\n   trên hình: ${hinh}\n   đã duyệt:  ${duyet}`); };
const dau = canh.find(s => s.to); if (!dau) dung('thiếu cảnh mở (to:true)');
so('tiêu đề', dau.tieu, L.tieu_de); so('câu mở', dau.loi, L.mo_dau);
if (y.length !== L.y.length) lech.push(`có ${y.length} ý, đã duyệt ${L.y.length}`);
else y.forEach((s, i) => so('ý ' + (i + 1), s.loi, `${dem[i]}. ${L.y[i][0]} ${L.y[i][1]}`));
so('đi khám', khac[0]?.loi || '', L.di_kham); so('câu kết', khac[1]?.loi || '', L.ket);
if (lech.length) { console.error('Chữ lệch lời đã duyệt:\n' + lech.map(x => ' - ' + x).join('\n')); await tat(1); }
console.log('Chữ khớp lời đã duyệt.');
await trang.goto('about:blank');

if (a.xem) {
  await trang.goto(url + '#xem=tat'); await trang.waitForFunction('document.title.startsWith("xong")', null, {timeout: 120000});
  fs.writeFileSync(a.xem, Buffer.from((await trang.evaluate('document.querySelector("canvas").toDataURL("image/png")')).split(',')[1], 'base64'));
  console.log(`Tờ xem thử: ${a.xem}. ${await trang.title()} giây.`);
}
if (a.ra) {
  const t0 = Date.now(); await trang.goto('about:blank'); await trang.goto(url + '#dung'); const [ma, tt] = await cho; fs.rmSync(nhac);
  if (!tt.font) dung('không tải được phông Be Vietnam Pro, chữ sẽ sai kiểu');
  console.log(`Vẽ ${n} khung, dài ${tt.giay.toFixed(1)} giây, xong sau ${Math.round((Date.now() - t0) / 1000)} giây, mã ${ma}.`); await tat(ma);
}
await tat(0);
