-- Rancangan basis data Direktori Kuliner Sekitar Kampus

CREATE TABLE kategori (
  id SERIAL PRIMARY KEY,
  nama VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE tempat_kuliner (
  id INT PRIMARY KEY,
  kategori_id INT NOT NULL REFERENCES kategori(id) ON DELETE RESTRICT,
  judul VARCHAR(150) NOT NULL,
  alamat TEXT NOT NULL,
  harga_rata_rata INT NOT NULL CHECK (harga_rata_rata >= 0),
  jam_buka VARCHAR(30) NOT NULL
);

-- Kategori yang digunakan oleh data direktori
INSERT INTO kategori (nama) VALUES
  ('Restoran'),
  ('Coffee Shop'),
  ('Bakery');

-- Data id mengikuti id dari dataset sumber.
INSERT INTO tempat_kuliner
  (id, kategori_id, judul, alamat, harga_rata_rata, jam_buka)
VALUES
  (1, (SELECT id FROM kategori WHERE nama = 'Restoran'), 'Snackgram Lampung', 'Jl. Airan Raya Jl. Camar No.49, Way Hui, Jati Agung, Lampung Selatan', 14533, '00:00-23:59 WIB'),
  (2, (SELECT id FROM kategori WHERE nama = 'Restoran'), 'Chicken steak.id', 'Jl. Hi Pangeransuhaimi, Harapan Jaya, Sukarame, Bandar Lampung', 26836, '12:00-21:30 WIB'),
  (3, (SELECT id FROM kategori WHERE nama = 'Coffee Shop'), 'Nuju Coffee Korpri | Coffee Shop Lampung', 'Jl. Ryacudu No.5, Harapan Jaya, Sukarame, Bandar Lampung', 20402, '09:30-00:00 WIB'),
  (4, (SELECT id FROM kategori WHERE nama = 'Restoran'), 'Pempek 115', 'Jl. Ryacudu No.4, korpri raya, Sukarame, Bandar Lampung', 7100, '07:56-22:00 WIB'),
  (5, (SELECT id FROM kategori WHERE nama = 'Coffee Shop'), 'MINUMIN ITERA, Way Huwi', 'Jl. Lapas Raya, Way Hui, Jati Agung, Lampung Selatan', 10211, '10:00-22:00 WIB'),
  (6, (SELECT id FROM kategori WHERE nama = 'Restoran'), 'Geprek KFC Kahfi Friedchicken, Gg Sakai Tj.seneng', 'Jl. Kaswari No.10, Way Hui, Jati Agung, Lampung Selatan', 13273, '10:00-21:00 WIB'),
  (7, (SELECT id FROM kategori WHERE nama = 'Restoran'), 'Nuggedtin-Katsu,Nugged,Steak-Berkualitas', 'Jl. Lapas Raya, RT.05/RW.Dusun 06, Way Hui, Jati Agung, Lampung Selatan', 19664, '09:00-21:00 WIB'),
  (8, (SELECT id FROM kategori WHERE nama = 'Bakery'), 'Roti bakar Sukarame Airan Raya', 'Jl. Airan Raya No. 1 Way Hui, Jati Agung, Lampung Selatan', 24323, '16:00-22:00 WIB'),
  (9, (SELECT id FROM kategori WHERE nama = 'Restoran'), 'Miebara Airan Raya', 'Jl. Airan Raya, Way Hui, Jati Agung, Lampung Selatan', 22988, '09:00-22:00 WIB'),
  (10, (SELECT id FROM kategori WHERE nama = 'Restoran'), 'Mie Jebew Mantap Airan', 'Jl. Airan Raya, Way Hui, Jati Agung, Lampung Selatan', 11725, '10:00-17:00 WIB'),
  (11, (SELECT id FROM kategori WHERE nama = 'Restoran'), 'Kantin Sean', 'Jl. Nangka III, Korpri Jaya, Sukarame, Bandar Lampung', 9143, '10:00-22:00 WIB');
