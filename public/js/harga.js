// Perhitungan harga di BROWSER, untuk ditampilkan ke pembeli sebelum memesan.
// Aturan lengkap ada di README.md bagian "Aturan Harga".

const PAJAK_PERSEN = 0.1; // pajak 10%
const BIAYA_LAYANAN = 2000; // biaya layanan per pesanan
const DISKON_PERSEN = 10; // diskon mahasiswa 10%
const MAKS_DISKON = 10000; // diskon maksimal per pesanan

// Diskon mahasiswa: 10% dari subtotal, dibulatkan ke bawah, maksimal Rp10.000.
function hitungDiskonBrowser(subtotal, mahasiswa) {
  if (!mahasiswa) return 0;
  return Math.min(Math.floor((subtotal * DISKON_PERSEN) / 100), MAKS_DISKON);
}

// keranjang: [{ id, nama, harga, jumlah }], mahasiswa: true / false
function hitungRincianBrowser(keranjang, mahasiswa = false) {
  if (keranjang.length === 0) {
    return { subtotal: 0, diskon: 0, pajak: 0, biaya_layanan: 0, total: 0 };
  }

  const subtotal = keranjang.reduce((jml, item) => jml + item.harga * item.jumlah, 0);
  const diskon = hitungDiskonBrowser(subtotal, mahasiswa);
  const pajak = Math.round((subtotal - diskon) * PAJAK_PERSEN);
  const total = subtotal - diskon + pajak + BIAYA_LAYANAN;

  return { subtotal, diskon, pajak, biaya_layanan: BIAYA_LAYANAN, total };
}

function formatRupiah(angka) {
  return "Rp" + Number(angka).toLocaleString("id-ID");
}

// Diskon ditampilkan sebagai pengurang, misalnya -Rp2.600. Tanpa diskon: Rp0.
function formatDiskon(angka) {
  return (angka > 0 ? "-" : "") + formatRupiah(angka);
}
