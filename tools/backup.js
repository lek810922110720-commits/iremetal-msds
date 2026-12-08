#!/usr/bin/env node
/*
 * 자료 백업 — `npm run backup`
 * data/, pdf/, pages/ 와 화면 파일(index.html, qr.html)을 묶어
 * backups/msds-backup-YYYYMMDD-HHMM.tar.gz 로 저장합니다.
 * (backups/ 폴더는 .gitignore 에 들어 있어 GitHub에 올라가지 않습니다.)
 * Windows 10 이상, macOS, Linux에 기본으로 있는 tar 명령을 사용합니다.
 *
 * 복원: 원하는 위치에서 `tar -xzf msds-backup-....tar.gz` 로 풀고
 *       풀린 폴더 내용을 프로젝트 폴더에 덮어쓴 뒤 `npm run check` 로 확인합니다.
 */
"use strict";
const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const d = new Date();
const p = (n) => String(n).padStart(2, "0");
const stamp = `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}`;
const outDir = path.join(root, "backups");
fs.mkdirSync(outDir, { recursive: true });
const out = path.join("backups", `msds-backup-${stamp}.tar.gz`);
const targets = ["data", "pdf", "pages", "index.html", "qr.html"].filter((t) => fs.existsSync(path.join(root, t)));

try {
  execFileSync("tar", ["-czf", out, ...targets], { cwd: root, stdio: "inherit" });
  const mb = (fs.statSync(path.join(root, out)).size / 1048576).toFixed(1);
  console.log(`백업 완료: ${out} (${mb} MB)`);
  console.log("이 파일을 회사 공유폴더·USB·구글 드라이브 등 GitHub 밖에도 한 부 보관하세요.");
} catch (e) {
  console.error("백업 실패: tar 명령을 찾을 수 없거나 실행에 실패했습니다. README의 '수동 백업' 방법을 사용하세요.");
  process.exit(1);
}
