package config

import (
	"log"
	"os"

	"github.com/imam/aiot-blog-service/models"
)

func SeedBlogData() {
	force := os.Getenv("SEED_BLOG_FORCE") == "true"
	var postCount int64
	DB.Model(&models.Post{}).Count(&postCount)
	if postCount > 0 && !force {
		return
	}
	if force && postCount > 0 {
		DB.Exec("TRUNCATE TABLE posts RESTART IDENTITY CASCADE")
	}

	log.Println("[Blog Service] Seeding dummy blog data...")

	categories := []string{
		"Investasi Saham",
		"Reksa Dana",
		"Crypto",
		"Keuangan Pribadi",
		"Pasar Saham",
	}

	for _, name := range categories {
		var count int64
		DB.Model(&models.Category{}).Where("name = ?", name).Count(&count)
		if count == 0 {
			DB.Create(&models.Category{Name: name})
		}
	}

	posts := []models.Post{
		{
			Title:    "5 Prinsip Dasar Investasi untuk Pemula di 2026",
			Slug:     "5-prinsip-dasar-investasi-pemula-2026",
			Excerpt:  "Memahami profil risiko, diversifikasi, dan disiplin kontribusi bulanan sebelum memilih instrumen investasi pertama Anda.",
			Category: "Keuangan Pribadi",
			ImageURL: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
			Content: `<p>Investasi bukan tentang mencari keuntungan cepat, melainkan membangun kebiasaan finansial yang konsisten.</p>
<ul><li>Tentukan tujuan finansial (pendidikan, pensiun, rumah).</li><li>Pisahkan dana darurat minimal 6 bulan pengeluaran.</li><li>Mulai dari instrumen berisiko rendah seperti reksa dana pasar uang.</li></ul>
<p>Evaluasi portofolio setiap kuartal, bukan setiap hari, agar emosi tidak menggerakkan keputusan.</p>`,
			Views: 128,
		},
		{
			Title:    "Reksa Dana vs Saham: Mana yang Cocok untuk Gaji UMR?",
			Slug:     "reksa-dana-vs-saham-gaji-umr",
			Excerpt:  "Perbandingan biaya, likuiditas, dan kompleksitas antara reksa dana indeks dan membeli saham langsung di bursa.",
			Category: "Reksa Dana",
			ImageURL: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80",
			Content: `<p>Reksa dana indeks cocok untuk investor yang ingin eksposur pasar tanpa memantau emiten satu per satu.</p>
<p>Saham individual memberi kontrol lebih besar tetapi menuntut riset laporan keuangan dan manajemen risiko yang ketat.</p>
<p>Strategi populer: 70% reksa dana indeks + 30% saham blue chip setelah dana darurat terpenuhi.</p>`,
			Views: 94,
		},
		{
			Title:    "Membaca Laporan Keuangan Emiten: Panduan 15 Menit",
			Slug:     "membaca-laporan-keuangan-emiten",
			Excerpt:  "Fokus pada arus kas, margin laba, dan utang jangka panjang sebelum membeli saham berdasarkan rumor.",
			Category: "Pasar Saham",
			ImageURL: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
			Content: `<p>Mulai dari laporan arus kas: apakah operasional positif tiga tahun terakhir?</p>
<p>Periksa rasio DER (Debt to Equity). Di atas 1,5 perlu analisis lebih dalam.</p>
<p>Bandingkan ROE antar periode untuk melihat efisiensi modal.</p>`,
			Views: 76,
		},
		{
			Title:    "Bitcoin & Ethereum: Risiko yang Harus Dipahami Pemula",
			Slug:     "bitcoin-ethereum-risiko-pemula",
			Excerpt:  "Volatilitas ekstrem, regulasi, dan keamanan dompet digital — hal yang sering diabaikan investor crypto baru.",
			Category: "Crypto",
			ImageURL: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&q=80",
			Content: `<p>Alokasikan maksimal 5–10% portofolio untuk aset kripto jika profil risiko Anda moderat.</p>
<p>Gunakan exchange berizin dan aktifkan 2FA. Jangan menyimpan seed phrase di cloud tanpa enkripsi.</p>
<p>Dollar-cost averaging mengurangi tekanan timing pasar yang volatil.</p>`,
			Views: 210,
		},
		{
			Title:    "Cara Menyusun Anggaran 50/30/20 untuk Keluarga Muda",
			Slug:     "anggaran-50-30-20-keluarga-muda",
			Excerpt:  "Alokasi 50% kebutuhan, 30% gaya hidup, dan 20% tabungan/investasi — disesuaikan dengan kondisi inflasi.",
			Category: "Keuangan Pribadi",
			ImageURL: "https://images.unsplash.com/photo-1554224311-beee415c201f?w=800&q=80",
			Content: `<p>Catat pengeluaran 30 hari pertama tanpa menghakimi diri sendiri.</p>
<p>Kurangi langganan yang jarang dipakai — seringkali 10–15% pengeluaran bisa dipangkas di sini.</p>
<p>Otomatiskan transfer ke rekening investasi di tanggal gajian.</p>`,
			Views: 55,
		},
		{
			Title:    "Indeks LQ45: Apa Itu dan Bagaimana Memanfaatkannya?",
			Slug:     "indeks-lq45-panduan",
			Excerpt:  "LQ45 berisi 45 saham likuid terbesar di BEI — sering dijadikan acuan reksa dana dan ETF lokal.",
			Category: "Investasi Saham",
			ImageURL: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&q=80",
			Content: `<p>Perusahaan dalam indeks ini biasanya memiliki kapitalisasi besar dan volume transaksi tinggi.</p>
<p>ETF yang men-track LQ45 memberi eksposur terdiversifikasi dengan biaya transaksi lebih rendah daripada membeli 45 saham terpisah.</p>`,
			Views: 88,
		},
		{
			Title:    "Dollar Cost Averaging: Studi Kasus 12 Bulan",
			Slug:     "dollar-cost-averaging-studi-kasus",
			Excerpt:  "Simulasi investasi rutin Rp500.000/bulan ke reksa dana campuran selama satu tahun penuh.",
			Category: "Reksa Dana",
			ImageURL: "https://images.unsplash.com/photo-1551281049-bebda4e38f71?w=800&q=80",
			Content: `<p>DCA menghaluskan harga beli rata-rata ketika pasar naik-turun.</p>
<p>Dalam periode sideways, investor DCA sering mengungguli yang menunggu "timing sempurna".</p>
<p>Kunci keberhasilan: konsistensi dan horizon minimal 3 tahun.</p>`,
			Views: 142,
		},
		{
			Title:    "Pajak Dividen & Capital Gain: Ringkasan untuk Investor Indonesia",
			Slug:     "pajak-dividen-capital-gain-indonesia",
			Excerpt:  "Kewajiban pelaporan SPT dan perbedaan perlakuan pajak antara dividen, obligasi, dan crypto.",
			Category: "Pasar Saham",
			ImageURL: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&q=80",
			Content: `<p>Dividen saham dikenakan pemotongan final oleh emiten untuk WNI residen.</p>
<p>Untuk obligasi dan reksa dana, cek status WHT di KIK dan laporan tahunan.</p>
<p>Simpan bukti transaksi minimal 5 tahun untuk keperluan audit.</p>`,
			Views: 67,
		},
	}

	for _, p := range posts {
		if err := DB.Create(&p).Error; err != nil {
			log.Println("[Blog Service] Gagal seed post:", p.Slug, err)
		}
	}

	log.Println("[Blog Service] Dummy blog seeded:", len(posts), "posts")
}
