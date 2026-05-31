-- Jalankan jika DB sudah punya posts dan ingin data dummy baru:
-- docker exec -i aiotchain_db psql -U quizuser -d quizdb < blog-service/scripts/reseed_blog.sql

TRUNCATE TABLE posts RESTART IDENTITY CASCADE;

INSERT INTO categories (name, created_at, updated_at) VALUES
  ('Investasi Saham', NOW(), NOW()),
  ('Reksa Dana', NOW(), NOW()),
  ('Crypto', NOW(), NOW()),
  ('Keuangan Pribadi', NOW(), NOW()),
  ('Pasar Saham', NOW(), NOW())
ON CONFLICT DO NOTHING;

-- Restart blog_service setelah ini agar Go seeder tidak perlu (data sudah di SQL)
