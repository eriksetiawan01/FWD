// Class Pelanggan
class Pelanggan {
  constructor(nama, nomorTelepon, kendaraanDisewa) {
    this.nama = nama;
    this.nomorTelepon = nomorTelepon;
    this.kendaraanDisewa = kendaraanDisewa;
  }

  // Metode untuk menampilkan detail penyewaan
  infoPelanggan() {
    return `Nama: ${this.nama}, Nomor Telepon: ${this.nomorTelepon}, Kendaraan Disewa: ${this.kendaraanDisewa}`;
  }
}

// Class Sistem Manajemen Transportasi
class SistemTransportasi {
  constructor() {
    this.daftarPelanggan = [];
  }

  // Metode untuk mencatat transaksi penyewaan
  tambahPelanggan(pelanggan) {
    this.daftarPelanggan.push(pelanggan);
    console.log(`Transaksi berhasil dicatat untuk ${pelanggan.nama}`);
  }

  // Metode untuk menampilkan daftar pelanggan yang sedang menyewa
  tampilkanDaftarPelanggan() {
    console.log("\n Daftar Pelanggan yang Sedang Menyewa Kendaraan:");
    if (this.daftarPelanggan.length === 0) {
      console.log("Belum ada pelanggan yang menyewa kendaraan.");
    } else {
      this.daftarPelanggan.forEach((pelanggan, index) => {
        console.log(`${index + 1}. ${pelanggan.infoPelanggan()}`);
      });
    }
  }
}


// Membuat sistem transportasi
const sistem = new SistemTransportasi();

// Membuat beberapa pelanggan
const pelanggan1 = new Pelanggan("Andi", "08123456789", "Mobil");
const pelanggan2 = new Pelanggan("Budi", "08234567890", "Motor");
const pelanggan3 = new Pelanggan("Citra", "08345678901", "Bus");

// Mencatat transaksi
sistem.tambahPelanggan(pelanggan1);
sistem.tambahPelanggan(pelanggan2);
sistem.tambahPelanggan(pelanggan3);

// Menampilkan daftar pelanggan
sistem.tampilkanDaftarPelanggan();
