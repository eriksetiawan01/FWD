// main.mjs
import { index, store, destroy } from "./controller.mjs";

const main = () => {
  // 1. Tampilkan data awal
  console.log("== Data Awal ==");
  index();

  // 2. Tambah 2 data baru
  console.log("\n== Tambah 2 Data Baru ==");
  store({ nama: "Data 11", umur: 30, alamat: "Jl. Data 11", email: "data11@mail.com" });
  store({ nama: "Data 12", umur: 31, alamat: "Jl. Data 12", email: "data12@mail.com" });

  // 3. Tampilkan data setelah ditambah
  console.log("\n== Setelah Ditambah ==");
  index();

  // 4. Hapus 1 data terakhir
  console.log("\n== Hapus Data Terakhir ==");
  destroy();

  // 5. Tampilkan data setelah dihapus
  console.log("\n== Setelah Dihapus ==");
  index();
};

main();
