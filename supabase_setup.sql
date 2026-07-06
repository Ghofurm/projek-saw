-- Skrip Setup Database Otomatis untuk Supabase (PostgreSQL)
-- Dikonversi dari spk_saw_db.sql (Data Asli Pengguna)
-- Anda dapat menjalankan skrip ini di SQL Editor dashboard Supabase Anda.

-- 1. Buat Tabel Kriteria jika belum ada
CREATE TABLE IF NOT EXISTS kriteria (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(10) CHECK (type IN ('benefit', 'cost')) NOT NULL,
  weight DECIMAL(5, 4) NOT NULL
);

-- 2. Buat Tabel Alternatif jika belum ada
CREATE TABLE IF NOT EXISTS alternatif (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

-- 3. Buat Tabel Nilai Alternatif (Matriks Keputusan) jika belum ada
CREATE TABLE IF NOT EXISTS nilai_alternatif (
  alternatif_id VARCHAR(50) REFERENCES alternatif(id) ON DELETE CASCADE,
  kriteria_id VARCHAR(50) REFERENCES kriteria(id) ON DELETE CASCADE,
  score DECIMAL(10, 4) NOT NULL,
  PRIMARY KEY (alternatif_id, kriteria_id)
);

-- 4. Disable RLS (Row Level Security) agar bisa diakses langsung dari frontend client anon
ALTER TABLE kriteria DISABLE ROW LEVEL SECURITY;
ALTER TABLE alternatif DISABLE ROW LEVEL SECURITY;
ALTER TABLE nilai_alternatif DISABLE ROW LEVEL SECURITY;

-- 5. Bersihkan data lama jika ada (opsional untuk fresh setup)
TRUNCATE TABLE nilai_alternatif CASCADE;
TRUNCATE TABLE alternatif CASCADE;
TRUNCATE TABLE kriteria CASCADE;

-- 6. Masukkan Data Asli Kriteria
INSERT INTO kriteria (id, name, type, weight) VALUES
('C1783305279217', 'Penjualan', 'benefit', 0.3000),
('C1783305288049', 'Margin', 'benefit', 0.2500),
('C1783305296709', 'Stok', 'benefit', 0.1500),
('C1783305305613', 'Rating', 'benefit', 0.1000),
('C1783305316900', 'Persaingan', 'cost', 0.2000);

-- 7. Masukkan Data Asli Alternatif
INSERT INTO alternatif (id, name) VALUES
('A1783305240759', 'A1'),
('A1783305244124', 'A2'),
('A1783305246563', 'A3'),
('A1783305248988', 'A4');

-- 8. Masukkan Data Asli Nilai Alternatif
INSERT INTO nilai_alternatif (alternatif_id, kriteria_id, score) VALUES
('A1783305240759', 'C1783305279217', 5.0000),
('A1783305240759', 'C1783305288049', 3.0000),
('A1783305240759', 'C1783305296709', 5.0000),
('A1783305240759', 'C1783305305613', 5.0000),
('A1783305240759', 'C1783305316900', 5.0000),
('A1783305244124', 'C1783305279217', 5.0000),
('A1783305244124', 'C1783305288049', 4.0000),
('A1783305244124', 'C1783305296709', 4.0000),
('A1783305244124', 'C1783305305613', 5.0000),
('A1783305244124', 'C1783305316900', 4.0000),
('A1783305246563', 'C1783305279217', 4.0000),
('A1783305246563', 'C1783305288049', 3.0000),
('A1783305246563', 'C1783305296709', 4.0000),
('A1783305246563', 'C1783305305613', 4.0000),
('A1783305246563', 'C1783305316900', 4.0000),
('A1783305248988', 'C1783305279217', 3.0000),
('A1783305248988', 'C1783305288049', 5.0000),
('A1783305248988', 'C1783305296709', 5.0000),
('A1783305248988', 'C1783305305613', 4.0000),
('A1783305248988', 'C1783305316900', 3.0000);
