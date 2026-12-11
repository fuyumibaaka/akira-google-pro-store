# Akira Google Pro Store (Ready for GitHub & Vercel)

Landing page toko satu paket **Google Pro All-in-One** (Google One 5 TB, Gemini Pro, Google Flow, Antigravity Pro, NotebookLM Plus, Whisk) dengan order langsung ke WhatsApp dan dua mode tema (Putih-Biru & Hitam-Biru).

## Cara Ganti Nomor WhatsApp & Harga

Buka file `src/config/store.ts`, lalu ubah bagian `STORE_CONFIG`:

```ts
export const STORE_CONFIG = {
  whatsappNumber: '6281234567890', // Ganti dengan nomor WA kamu (format 628xxx, tanpa + dan 0)
  storeName: 'Akira Google Pro',
  priceOriginal: 309000,
  pricePromo: 50000,
  // ...
};
```

## Cara Upload ke GitHub & Deploy ke Vercel

1. Ekstrak file ZIP ini.
2. Edit nomor WhatsApp di `src/config/store.ts`.
3. Buat repository baru di GitHub, lalu upload semua isi folder ini (atau `git init && git add . && git commit -m "init" && git push`).
4. Buka [vercel.com](https://vercel.com), klik **Add New Project**, pilih repository GitHub tadi, lalu klik **Deploy**.
   - Framework Preset otomatis terdeteksi: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`

## Menjalankan Lokal (Opsional)

```bash
npm install
npm run dev
```
