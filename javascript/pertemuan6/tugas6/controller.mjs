import users from "./data.mjs";

// Menampilkan semua data
const index = () => {
  console.log("=== Data Users ===");
  users.map((user, i) => {
    console.log(`${i + 1}. ${user.nama}, ${user.umur} tahun, ${user.alamat}, ${user.email}`);
  });
};

// Menambah data
const store = (user) => {
  users.push(user);
  console.log(`Data baru berhasil ditambahkan: ${user.nama}`);
};

// Menghapus data terakhir
const destroy = () => {
  const removed = users.pop();
  console.log(`Data dihapus: ${removed.nama}`);
};

export { index, store, destroy };
