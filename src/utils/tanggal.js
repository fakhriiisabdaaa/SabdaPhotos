const dua = (angka) => String(angka).padStart(2, "0");

// Tanggal hari ini dengan format yang dipakai input tanggal: 2026-12-28
export function tanggalHariIni() {
  const hari = new Date();
  return [
    hari.getFullYear(),
    dua(hari.getMonth() + 1),
    dua(hari.getDate()),
  ].join("-");
}

// "2026-12-28" menjadi "28.12.26"
export function tanggalPendek(tanggal) {
  if (!tanggal) return "";
  const [tahun, bulan, hari] = tanggal.split("-");
  return `${hari}.${bulan}.${tahun.slice(-2)}`;
}

// Nama file unduhan, contohnya SabdaPhotos-2026-12-28-1553.png
export function namaFile() {
  const jam = new Date();
  const waktu = dua(jam.getHours()) + dua(jam.getMinutes());
  return `SabdaPhotos-${tanggalHariIni()}-${waktu}.png`;
}
