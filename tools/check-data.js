#!/usr/bin/env node
/*
 * 자료 점검 도구 — `npm run check` (또는 `node tools/check-data.js`)
 * data/msds-data.js 를 읽어 다음을 확인합니다.
 *  1) 제품 ID 중복·형식 (QR 주소에 쓰이므로 영문 소문자·숫자·하이픈만)
 *  2) PDF 파일과 쪽 이미지(pages/<이름>/p01.jpg ...)가 모두 있는지
 *  3) 이전 자료(history) 파일도 모두 있는지
 *  4) 어디에도 연결되지 않은 파일 목록 (참고용, 오류 아님)
 * 문제가 있으면 종료 코드 1로 끝나므로 GitHub Actions 등에서도 쓸 수 있습니다.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "data/msds-data.js"), "utf8"), ctx, { filename: "data/msds-data.js" });
const data = ctx.window.MSDS_DATA;

let errors = 0, warns = 0;
const err = (m) => { errors++; console.log("  ✗ " + m); };
const warn = (m) => { warns++; console.log("  ! " + m); };
const exists = (p) => fs.existsSync(path.join(root, p));
const pageDir = (file) => file.replace(/^pdf\//, "pages/").replace(/\.pdf$/, "");
const pad = (n) => (n < 10 ? "0" + n : String(n));
const used = new Set();

function checkDoc(label, file, pages) {
  if (!file || !/^pdf\/[^/]+\.pdf$/.test(file)) { err(`${label}: file 경로 형식 오류 (${file})`); return; }
  if (!exists(file)) err(`${label}: PDF 없음 → ${file}`);
  used.add(file);
  const dir = pageDir(file);
  if (!Number.isInteger(pages) || pages < 1) { err(`${label}: pages 값 오류 (${pages})`); return; }
  for (let n = 1; n <= pages; n++) {
    const img = `${dir}/p${pad(n)}.jpg`;
    used.add(img);
    if (!exists(img)) err(`${label}: 쪽 이미지 없음 → ${img}`);
  }
  if (exists(`${dir}/p${pad(pages + 1)}.jpg`)) warn(`${label}: pages(${pages})보다 이미지가 더 있습니다. 쪽수를 확인하세요.`);
}

if (!data || !Array.isArray(data.items)) { console.log("data/msds-data.js 에서 MSDS_DATA.items 를 찾지 못했습니다."); process.exit(1); }

console.log(`제품 MSDS ${data.items.length}종, 교육자료 ${(data.edu || []).length}건 점검 (자료 갱신일 ${data.updated || "-"})`);
const ids = new Set();
const RESERVED = /^(view-|qr$|site$)/;
for (const it of data.items) {
  const label = `[${it.id}] ${it.name || ""}`;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(it.id || "")) err(`${label}: id는 영문 소문자·숫자·하이픈만 사용`);
  if (RESERVED.test(it.id)) err(`${label}: 'view-', 'qr', 'site'로 시작하는 id는 쓸 수 없습니다.`);
  if (ids.has(it.id)) err(`${label}: id 중복`);
  ids.add(it.id);
  for (const k of ["dept", "name", "company", "signal", "revisedText"]) if (!it[k]) warn(`${label}: '${k}' 값이 비어 있습니다.`);
  if (it.revised && !/^\d{4}-\d{2}-\d{2}$/.test(it.revised)) err(`${label}: revised는 YYYY-MM-DD 형식이어야 합니다 (${it.revised})`);
  if (!Array.isArray(it.hazards)) err(`${label}: hazards는 목록([])이어야 합니다.`);
  checkDoc(label, it.file, it.pages);
  (it.history || []).forEach((h, i) => checkDoc(`${label} 이전자료#${i + 1}`, h.file, h.pages));
}
for (const e of data.edu || []) {
  if (ids.has(e.id)) err(`[${e.id}] 교육자료 id가 제품 id와 겹칩니다.`);
  ids.add(e.id);
  checkDoc(`[${e.id}] ${e.name}`, e.file, e.pages);
}

// 연결되지 않은 파일 (참고)
const orphans = [];
for (const top of ["pdf", "pages"]) {
  const walk = (d) => {
    if (!fs.existsSync(path.join(root, d))) return;
    for (const f of fs.readdirSync(path.join(root, d))) {
      const rel = `${d}/${f}`;
      if (fs.statSync(path.join(root, rel)).isDirectory()) walk(rel);
      else if (!used.has(rel)) orphans.push(rel);
    }
  };
  walk(top);
}
if (orphans.length) {
  const dirs = [...new Set(orphans.map((p) => (p.startsWith("pages/") ? p.split("/").slice(0, 2).join("/") + "/" : p)))];
  console.log(`\n(참고) 화면에 연결되지 않은 보관 파일 ${orphans.length}개 — 지워도 되지만 보관용으로 남겨 둔 것입니다:`);
  dirs.forEach((d) => console.log("  - " + d));
}

console.log(`\n결과: 오류 ${errors}건, 확인 필요 ${warns}건`);
process.exit(errors ? 1 : 0);
