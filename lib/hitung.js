// Perhitungan harga di SERVER.
// Server selalu menghitung ulang total supaya harga tidak bisa dicurangi dari browser.
// Aturan lengkap ada di README.md bagian "Aturan Harga".

const { MENU } = require("../data/menu");

const PERSEN_PAJAK = 0.1; // pajak 10%
const BIAYA_LAYANAN = 2000; // biaya layanan per pesanan
const PERSEN_DISKON = 10; // diskon mahasiswa 10%
const MAKS_DISKON = 10000; // diskon maksimal per pesanan

function cariMenu(id) {
  return MENU.find((m) => m.id === Number(id));
}

// Diskon mahasiswa: 10% dari subtotal, dibulatkan ke bawah, maksimal Rp10.000.
function hitungDiskon(subtotal, mahasiswa) {
  if (!mahasiswa) return 0;
  return Math.min(Math.floor((subtotal * PERSEN_DISKON) / 100), MAKS_DISKON);
}

// items: [{ id, jumlah }], mahasiswa: true / false
function hitungRincian(items, mahasiswa = false) {
  let subtotal = 0;
  for (const item of items) {
    const menu = cariMenu(item.id);
    if (!menu) throw new Error(`Menu dengan id ${item.id} tidak ditemukan`);
    subtotal += menu.harga * item.jumlah;
  }

  const diskon = hitungDiskon(subtotal, mahasiswa);
  const pajak = Math.round((subtotal - diskon) * PERSEN_PAJAK);
  const total = subtotal - diskon + pajak + BIAYA_LAYANAN;

  return { subtotal, diskon, pajak, biaya_layanan: BIAYA_LAYANAN, total };
}

module.exports = { hitungRincian, cariMenu };
