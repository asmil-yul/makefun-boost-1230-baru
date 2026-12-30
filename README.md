# Boost X — Edisi 30 Desember 2026

[![Make.fun bounty](https://make.fun/badge/boost-x-daily-20261230-2000.svg)](https://make.fun/bounties/boost-x-daily-20261230-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261230-2000/asmil-yul/makefun-boost-1230-baru/rank.svg)](https://make.fun/bounties/boost-x-daily-20261230-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261230-2000/asmil-yul/makefun-boost-1230-baru/reward.svg)](https://make.fun/bounties/boost-x-daily-20261230-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261230-2000)

Entry bounty Boost X harian Make.fun edisi 30 Desember 2026
(`boost-x-daily-20261230-2000`, buka 31 Desember 2026 03.00 WIB,
tutup 1 Januari 2027 03.00 WIB).

## Cara kerja

- Akun X [@nisahajahya](https://x.com/nisahajahya) membuat 4 quote,
  masing-masing meng-quote post pool berbeda dari
  [@makefunai](https://x.com/makefunai) dengan ID di atas floor brief.
- Tiap teks unik, memuat persis `@makefunai`, `make.fun`, dan play code
  masing-masing. Play code dicocokkan 4/4 dari dua sumber akun
  terautentikasi independen sebelum tayang, bukan dari brief.
- Post pool di-like dari akun yang sama, jeda alami antar-post,
  engagement organik tanpa pengaturan serempak.
- URL quote dicatat di `POSTS.json`; validator `main.ts` memeriksa
  format dan menyalin file apa adanya ke direktori output.
- Posting + submit satu run, target <30 menit setelah quote terakhir,
  karena skor hanya kenaikan engagement setelah entry.

## Skor

Repost 2 poin, quote terhitung 2 poin (maks 1/4 like gained per post),
like 1 poin, views tie-break. Hanya kenaikan setelah entry yang dihitung.

## Validator

Node.js 22, standard library saja:

```sh
node main.ts
```

Membaca `POSTS.json` di samping `main.ts`, menyalin byte-for-byte ke
`/output/POSTS.json` (bisa diubah lewat `MAKEFUN_BOT_DIR` /
`MAKEFUN_OUTPUT_DIR`). Menolak file kosong, >4 post, URL di luar pola
`https://x.com/nisahajahya/status/<digits>`, dan ID/URL dobel.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
