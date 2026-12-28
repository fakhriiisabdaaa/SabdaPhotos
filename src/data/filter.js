// Daftar filter. "langkah" dibaca oleh dua bagian:
// 1. filterKeCss, untuk pratinjau di layar
// 2. utils/strip.js, untuk hasil akhir
// Angka 1 berarti normal, kecuali sepia dan grayscale: 0 normal, 1 penuh.
export const daftarFilter = [
  { id: "asli", nama: "Asli", langkah: [] },
  { id: "hitamPutih", nama: "Hitam Putih", langkah: [["grayscale", 1]] },
  {
    id: "vintage",
    nama: "Vintage",
    langkah: [
      ["sepia", 0.55],
      ["contrast", 0.95],
      ["saturate", 1.15],
    ],
  },
  {
    id: "soft",
    nama: "Soft",
    langkah: [
      ["brightness", 1.08],
      ["saturate", 0.75],
      ["contrast", 0.92],
    ],
  },
];

// Contoh hasil: "sepia(0.55) contrast(0.95) saturate(1.15)"
export function filterKeCss(filter) {
  if (filter.langkah.length === 0) return "none";
  return filter.langkah.map(([nama, nilai]) => `${nama}(${nilai})`).join(" ");
}
