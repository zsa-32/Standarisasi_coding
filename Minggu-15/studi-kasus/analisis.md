# Analisis UserService

| Baris | Titik keputusan |
|---|---|
| 4 | if tipe admin |
| 5 | if usia admin > 18 |
| 6 | if admin aktif |
| 7 | if peran admin super |
| 18 | else if tipe user |
| 19 | if usia user > 18 |

CC = 1 + 6 = 7. Klausa else tidak menambah keputusan mandiri. Materi menampilkan petunjuk 9, sedangkan hitungan eksplisit dari cuplikan menghasilkan 7 sesuai rumus pada panduan. Skrip cek_cc.py mengonfirmasi hasil.

| Baris | Code smell | Refaktor |
|---|---|---|
| 2–3 | Tujuh parameter, dua tidak dipakai | Pertahankan signature publik dan gunakan record UserInput yang lebih ringkas |
| 4–8 | Empat tingkat kondisi bersarang | Ekstrak handler admin lalu pakai guard clause |
| 4, 7, 18 | Magic strings untuk tipe dan peran | Kelompokkan tipe di switch dan beri konstanta pada peran super |
| 5, 19 | Ambang usia literal berulang | Pakai konstanta AGE_THRESHOLD |
| 4–25 | Klasifikasi dan format hasil bercampur | Gunakan helper untuk tiap jenis pengguna |

Metode contoh pendek secara fisik. Masalahnya ialah kedalaman percabangan dan tanggung jawab yang bercampur. Refaktor memindahkan keputusan ke metode yang dapat dibaca satu per satu. Tujuh skenario Java lulus, termasuk batas usia, admin tidak aktif, dan tipe tidak dikenal.

```sh
javac -d out UserService.java UserServiceRefactored.java UserServiceTest.java
java -cp out UserServiceTest
python cek_cc.py
```
