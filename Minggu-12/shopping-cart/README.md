# Pengujian ShoppingCart

ShoppingCart menambah dan menghapus produk, menggabungkan kuantitas, serta menghitung total rupiah dan diskon. Suite menggunakan Node.js 24, node:test, assert, ESLint, dan Prettier.

```sh
npm ci
npm run lint
npm run format:check
npm test
npm run test:coverage
```

Tes di tests/ShoppingCart.test.js mengikuti Arrange, Act, Assert. Coverage hanya menghitung src/**. Workflow menjalankan lint, format dan gate 80% untuk line, branch dan function. Pada repo GitHub, jadikan Shopping Cart quality sebagai required status check untuk main dan wajibkan pull request. Hook pre-commit menjalankan lint dan format pada salinan kerja, sehingga bersihkan perubahan lokal yang tidak berhubungan sebelum commit.

Bukti GitHub Actions untuk format check tersedia pada pull request #1.
