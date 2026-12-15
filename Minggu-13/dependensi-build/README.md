# Dependensi dan build yang dapat diulang

Pakai Node.js dari .nvmrc. Jalankan npm ci, npm test, npm run build, npm start, dan npm audit. Simpan package-lock.json di Git. Untuk Docker, jalankan docker build -t praktik-build . lalu docker run --rm praktik-build.

Workflow pada salinan repo gabungan berjalan dari Minggu-13/dependensi-build. Untuk repo mandiri letakkan file ini di root proyek, pindahkan workflow ke .github/workflows pada root repo, dan ganti path Minggu-13/dependensi-build menjadi titik.

Studi kasus utama adalah build tidak reproducible. Berkas bukti merekam dua build bersih dan satu uji lockfile tidak sinkron.
