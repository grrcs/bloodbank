-- Seed data: Lokasi PMI dan layanan darah di Bandung
INSERT INTO lokasi (name, address, city, latitude, longitude) VALUES
('PMI Kota Bandung', 'Jl. Aceh No.79, Cihapit, Kec. Bandung Wetan', 'Bandung', -6.9073, 107.6186);

INSERT INTO lokasi (name, address, city, latitude, longitude) VALUES
('UTD PMI Kota Bandung', 'Jl. Supratman No.73, Cihapit, Kec. Bandung Wetan', 'Bandung', -6.9095, 107.6231);

INSERT INTO lokasi (name, address, city, latitude, longitude) VALUES
('RSUP Dr. Hasan Sadikin', 'Jl. Pasteur No.38, Pasteur, Kec. Sukajadi', 'Bandung', -6.8942, 107.5938);

INSERT INTO lokasi (name, address, city, latitude, longitude) VALUES
('RS Borromeus', 'Jl. Ir. H. Juanda No.100, Lebakgede, Kec. Coblong', 'Bandung', -6.8932, 107.6181);

INSERT INTO lokasi (name, address, city, latitude, longitude) VALUES
('RSUD Al-Ihsan Provinsi Jawa Barat', 'Jl. Kiastramanggala No.12, Baleendah, Kab. Bandung', 'Bandung', -6.9888, 107.6278);

INSERT INTO lokasi (name, address, city, latitude, longitude) VALUES
('RS Al-Islam Bandung', 'Jl. Soekarno Hatta No.644, Manjahlega, Kec. Rancasari', 'Bandung', -6.9518, 107.6573);

INSERT INTO lokasi (name, address, city, latitude, longitude) VALUES
('RS Advent Bandung', 'Jl. Cihampelas No.161, Cipaganti, Kec. Coblong', 'Bandung', -6.8872, 107.6036);

INSERT INTO lokasi (name, address, city, latitude, longitude) VALUES
('RSU Kota Bandung', 'Jl. Rumah Sakit No.22, Ujungberung, Kec. Ujungberung', 'Bandung', -6.9133, 107.7089);

-- Seed data: Stok darah di beberapa lokasi
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (1, 'A+', 25);
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (1, 'B+', 18);
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (1, 'O+', 32);
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (1, 'AB+', 10);
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (2, 'A+', 15);
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (2, 'B-', 8);
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (2, 'O-', 12);
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (3, 'A+', 20);
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (3, 'B+', 14);
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (3, 'O+', 28);
INSERT INTO stok_darah (location_id, blood_type, quantity) VALUES (3, 'AB-', 5);
