# day6 — Investment Research Agent

Implementasi agent riset saham dengan Anvia, tracing ke Lens. Data tool dummy 

## Tool dummy

Dua tool independen dijalankan bersamaan:

- `get-company-fundamentals` → revenue growth, P/E, debt-to-equity
- `get-market-signals` → perubahan 30 hari, volatilitas, trend

## Setup

Buat `.env`:

```bash
OPENAI_API_KEY=...
OPENAI_BASE_URL=...

ANVIA_LENS_BASE_URL=http://localhost:1111
ANVIA_LENS_PUBLIC_KEY=pk-lens-...
ANVIA_LENS_SECRET_KEY=sk-lens-...
```

Stack Lens lokal ada di `lens/docker-compose.yml` (jalankan dengan `docker compose up -d`).

## Run

```bash
bun install
bun run src/index.ts
bun check
```

## Catatan capture

`src/lens.ts` memakai `captureMode: "safe"` — input/output tidak dikirim, jadi panel Input/Output di Lens kosong. Ganti ke `"full"` untuk demo agar prompt, argumen tool, dan hasil tool ikut terkirim.

## Screenshot

![Trace agent di Lens](<Screenshot From 2026-11-28 18-29-57.png>)
