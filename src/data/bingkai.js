import senyum from "../assets/pose-senyum.svg";
import tertawa from "../assets/pose-tertawa.svg";
import duaJari from "../assets/pose-dua-jari.svg";
import terkejut from "../assets/pose-terkejut.svg";
import motifTirai from "../assets/motif-tirai.svg";
import motifPesta from "../assets/motif-pesta.svg";
import motifBatik from "../assets/motif-batik.svg";

// Daftar bingkai. Tambah satu baris di sini, bingkai baru langsung muncul
// di Galeri, halaman Hias, dan hasil unduhan.
// Wajib   : id, nama, jenis ("tema" atau "polos"), warna, warnaTeks, contoh
// Opsional: motif (gambar yang diulang), alas (warna di belakang teks),
//           pita (warna garis di bagian bawah)
export const daftarBingkai = [
  { id: "tirai", nama: "Tirai Merah", jenis: "tema", warna: "#c8102e", warnaTeks: "#ffffff", motif: motifTirai, alas: "#c8102e", contoh: senyum },
  { id: "wisuda", nama: "Wisuda", jenis: "tema", warna: "#15131a", warnaTeks: "#ffd84d", pita: "#ffd84d", contoh: duaJari },
  { id: "pesta", nama: "Ulang Tahun", jenis: "tema", warna: "#ffd84d", warnaTeks: "#c8102e", motif: motifPesta, alas: "#ffffff", contoh: tertawa },
  { id: "batik", nama: "Motif Batik", jenis: "tema", warna: "#4a2616", warnaTeks: "#f4dca8", motif: motifBatik, alas: "#4a2616", contoh: terkejut },
  { id: "merah", nama: "Merah", jenis: "polos", warna: "#c8102e", warnaTeks: "#ffffff", contoh: senyum },
  { id: "hitam", nama: "Hitam", jenis: "polos", warna: "#15131a", warnaTeks: "#ffffff", contoh: tertawa },
  { id: "putih", nama: "Putih", jenis: "polos", warna: "#ffffff", warnaTeks: "#15131a", contoh: duaJari },
  { id: "kuning", nama: "Kuning", jenis: "polos", warna: "#ffd84d", warnaTeks: "#15131a", contoh: terkejut },
  { id: "merahMuda", nama: "Merah Muda", jenis: "polos", warna: "#f7c8d0", warnaTeks: "#15131a", contoh: duaJari },
  { id: "biru", nama: "Biru", jenis: "polos", warna: "#2e5d8b", warnaTeks: "#ffffff", contoh: tertawa },
];

export const bingkaiAwal = daftarBingkai.find((b) => b.id === "merah");

// Gaya CSS untuk menampilkan contoh bingkai di layar.
export function gayaBingkai(bingkai, tebalPita = 7) {
  return {
    backgroundColor: bingkai.warna,
    backgroundImage: bingkai.motif ? `url("${bingkai.motif}")` : "none",
    boxShadow: bingkai.pita
      ? `inset 0 -${tebalPita}px 0 ${bingkai.pita}`
      : undefined,
  };
}
