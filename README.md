# NOVA — 3D Company Profile (Fusion Energy & Aerospace)

Website company profile single-page yang imersif dengan animasi 3D "Energy Core".
Dibangun dengan **React + TypeScript + Tailwind CSS + Three.js** (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`).

## ✨ Fitur
- 10 section: Navbar, Hero, About, Stats, Capabilities, 3D Showcase, Timeline, Testimonials, CTA, Footer.
- **Energy Core 3D**: bola energi terdistorsi (`MeshDistortMaterial`) yang berdenyut, dua cincin orbit, partikel `Sparkles`, dan starfield.
- **Bloom post-processing** membuat objek emissive bersinar (efek glow memukau).
- **Parallax kursor** + **interaksi scroll** (skala/rotasi) via `useFrame` + `THREE.MathUtils.damp`.
- Animasi reveal antar-section dengan **framer-motion** (variants & viewport).
- Tema cosmic gelap, glassmorphism, gradient teks neon.

## 🚀 Menjalankan

```bash
npm install
npm run dev
```

Buka URL yang muncul (biasanya http://localhost:5173).

## 🏗️ Build Produksi

```bash
npm run build
npm run preview
```

## 📁 Struktur

```
src/
├── components/
│   ├── Navbar.tsx  Hero.tsx  About.tsx  Stats.tsx
│   ├── Services.tsx  Showcase.tsx  Timeline.tsx
│   ├── Testimonials.tsx  CTA.tsx  Footer.tsx
│   └── three/
│       ├── Scene.tsx        # Canvas, lights, Stars, Bloom
│       └── EnergyCore.tsx   # objek 3D + logika interaksi
├── hooks/        useMouse.ts, useScrollProgress.ts
├── lib/          motion.ts (preset framer-motion)
├── data/         content.ts (konten section)
├── App.tsx  main.tsx  index.css
```

## 🧠 Logika Interaksi 3D
- **Kursor**: `useMouse` menyimpan posisi kursor ter-normalisasi ([-1,1]) di `ref`, dipakai sebagai offset rotasi inti; pengaruhnya memudar saat scroll.
- **Scroll**: `useScrollProgress` menghitung progress 0→1 hingga Showcase Section. Progress menggerakkan skala inti, dihaluskan dengan `damp` di dalam `useFrame` (independen frame rate).
