# Zettagain

Platform pembelajaran dan komunitas berbasis web: LMS, blog, komunitas, game edukatif, pembayaran, dan pembuat CV — dengan arsitektur microservices dan frontend Next.js.

Repository: [github.com/Imamabdulfatah/zettagain](https://github.com/Imamabdulfatah/zettagain)

## Struktur proyek

| Direktori | Peran |
|-----------|--------|
| [`frontend/`](./frontend/) | Aplikasi utama (Next.js 15, React 19) |
| [`resume/`](./resume/) | Aplikasi pembuat CV (Next.js) |
| [`api-gateway/`](./api-gateway/) | Nginx reverse proxy ke layanan backend |
| [`auth-service/`](./auth-service/) | Autentikasi (JWT, Google OAuth) |
| [`lms-service/`](./lms-service/) | Learning paths, quiz, sertifikat |
| [`blog-service/`](./blog-service/) | Blog & newsletter |
| [`community-service/`](./community-service/) | Forum & portofolio komunitas |
| [`game-service/`](./game-service/) | Game & skor |
| [`payment-service/`](./payment-service/) | Pembayaran (Midtrans) |
| [`resume-service/`](./resume-service/) | API data CV |
| [`backend/`](./backend/) | Monolith legacy (masih dipakai gateway) |
| [`python-ai/`](./python-ai/) | Layanan AI (visual portfolio) |

## Fitur utama

- Jalur belajar, modul, quiz, dan sertifikat
- Blog dengan editor Tiptap (rich text, kode, media)
- Komunitas, komentar, dan portofolio
- Game edukatif & papan skor
- Login JWT & Google OAuth
- Pembayaran Midtrans
- PWA (frontend)
- Visualisasi 3D (Three.js / React Three Fiber)

## Tech stack

**Frontend:** Next.js 15, Tailwind CSS, Tiptap, Three.js  
**Backend:** Go (Gin), PostgreSQL, Kafka (community & game)  
**Infrastruktur:** Docker Compose, Nginx API gateway

## Menjalankan dengan Docker (disarankan)

1. Salin variabel lingkungan yang dibutuhkan (lihat `.env.example` di masing-masing service).
2. Dari root repository:

```bash
docker compose up -d --build
```

- API Gateway: `http://localhost:8080`
- Python AI: `http://localhost:8000`
- PostgreSQL: database `quizdb` (user `quizuser`)

## Pengembangan lokal

### Frontend utama

```bash
cd frontend
npm install
cp .env.example .env.local   # sesuaikan URL API
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### Service Go (contoh: auth)

```bash
cd auth-service
cp .env.example .env
go run main.go
```

Setiap microservice punya port sendiri; di produksi lalu lintas lewat `api-gateway` pada port `8080`.

### Prasyarat

- Node.js 20+
- Go 1.24+
- PostgreSQL 16+ (atau pakai container `db` dari Compose)
- Docker & Docker Compose (opsional, untuk stack penuh)

## Lisensi

MIT — lihat [LICENSE](./LICENSE).
