# Kuis latihan teori metrik

Soal resmi T1 tidak terdapat pada ZIP materi. Pertanyaan ini disusun sebagai latihan persiapan.

1. Apa arti CC 7? **Jawab:** Terdapat tujuh jalur independen pada model aliran yang diukur.
2. Hitung CC dari dua if dan satu &&. **Jawab:** 4 apabila operator && dihitung sebagai keputusan short-circuit.
3. Apa beda line dan branch coverage? **Jawab:** Line mengukur baris yang dieksekusi, sementara branch mengukur cabang yang dijangkau.
4. Apakah 100% line coverage cukup untuk menjamin hasil? **Jawab:** Tidak. Kualitas asersi, kasus batas, dan kombinasi kondisi tetap perlu diperiksa.
5. Berapa 6 baris duplikat dari 150 baris yang diukur? **Jawab:** 4%.
6. Apa arti cohesion? **Jawab:** Derajat hubungan tanggung jawab dalam satu komponen.
7. Apa dampak fan-out tinggi? **Jawab:** Lebih banyak dependensi perlu dipahami atau dijaga ketika komponen diubah.
8. Apa masukan Maintainability Index? **Jawab:** Umumnya LOC, cyclomatic complexity dan Halstead volume. Rumus dan skala dapat berbeda per alat.
9. CC rata-rata 3,04 dan maksimum 23. Target ≤10 dan ≤20. Apa hasil gate? **Jawab:** Gagal pada syarat maksimum.
10. Apa batas audit dependensi produksi? **Jawab:** Membandingkan paket produksi dengan advisori yang diketahui registry pada saat audit.
11. Apa yang membedakan ukuran proyek dan produksi? **Jawab:** Scope proyek dapat mencakup tes, contoh, dan tooling. Scope produksi berfokus pada program yang dipakai pengguna.
12. Apa yang harus disimpan untuk mengulang analisis? **Jawab:** Hash commit, lockfile, versi alat, scope, konfigurasi dan hasil mentah.
