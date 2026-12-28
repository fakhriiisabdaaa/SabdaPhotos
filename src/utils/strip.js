import { terapkanFilter } from "./warna";

// Semua ukuran dalam piksel hasil akhir.
const TEPI = 60; // jarak foto ke pinggir strip
const JARAK = 30; // jarak antarfoto
const UKURAN_MOTIF = 72;
const TINGGI_PITA = 36;
const UKURAN_TEKS = 84;

// Menyusun semua foto menjadi satu gambar strip di atas kanvas.
// skala 1 = ukuran penuh untuk diunduh, 0.4 = kecil dan cepat untuk pratinjau.
export async function susunStrip({
  foto,
  tataLetak,
  filter,
  bingkai,
  teks,
  skala = 1,
}) {
  const { lebar, tinggi, kolom } = tataLetak;
  const kanvas = buatKanvas(lebar * skala, tinggi * skala);
  const ctx = kanvas.getContext("2d");
  ctx.scale(skala, skala);

  // 1. Bingkai
  await gambarBingkai(ctx, bingkai, lebar, tinggi);

  // 2. Foto, satu per satu dari kiri ke kanan lalu ke bawah
  const lebarFoto = Math.round(
    (lebar - TEPI * 2 - JARAK * (kolom - 1)) / kolom,
  );
  const tinggiFoto = Math.round((lebarFoto * 3) / 4);

  for (let i = 0; i < foto.length; i++) {
    const x = TEPI + (i % kolom) * (lebarFoto + JARAK);
    const y = TEPI + Math.floor(i / kolom) * (tinggiFoto + JARAK);
    const hasil = await fotoBerfilter(
      foto[i],
      filter,
      lebarFoto * skala,
      tinggiFoto * skala,
    );
    ctx.drawImage(hasil, x, y, lebarFoto, tinggiFoto);
  }

  // 3. Teks, di tengah ruang kosong bagian bawah
  if (teks) {
    const baris = Math.ceil(foto.length / kolom);
    const bawahFoto = TEPI + baris * tinggiFoto + (baris - 1) * JARAK;
    const batasBawah = bingkai.pita ? tinggi - TINGGI_PITA : tinggi;
    await tulisTeks(ctx, teks, bingkai, {
      x: lebar / 2,
      y: (bawahFoto + batasBawah) / 2,
      lebarMaks: lebar - TEPI * 2,
    });
  }

  return kanvas;
}

async function gambarBingkai(ctx, bingkai, lebar, tinggi) {
  ctx.fillStyle = bingkai.warna;
  ctx.fillRect(0, 0, lebar, tinggi);

  if (bingkai.motif) {
    // Satu ubin motif digambar dulu, lalu diulang ke seluruh bingkai.
    const ubin = buatKanvas(UKURAN_MOTIF, UKURAN_MOTIF);
    const gambar = await muatGambar(bingkai.motif);
    ubin.getContext("2d").drawImage(gambar, 0, 0, UKURAN_MOTIF, UKURAN_MOTIF);
    ctx.fillStyle = ctx.createPattern(ubin, "repeat");
    ctx.fillRect(0, 0, lebar, tinggi);
  }

  if (bingkai.pita) {
    ctx.fillStyle = bingkai.pita;
    ctx.fillRect(0, tinggi - TINGGI_PITA, lebar, TINGGI_PITA);
  }
}

async function fotoBerfilter(alamat, filter, lebar, tinggi) {
  const gambar = await muatGambar(alamat);
  const kanvas = buatKanvas(lebar, tinggi);
  const ctx = kanvas.getContext("2d");
  ctx.drawImage(gambar, 0, 0, kanvas.width, kanvas.height);

  if (filter.langkah.length > 0) {
    const piksel = ctx.getImageData(0, 0, kanvas.width, kanvas.height);
    terapkanFilter(piksel.data, filter.langkah);
    ctx.putImageData(piksel, 0, 0);
  }
  return kanvas;
}

async function tulisTeks(ctx, teks, bingkai, { x, y, lebarMaks }) {
  const font = (ukuran) =>
    `700 ${ukuran}px "Bricolage Grotesque", Arial, sans-serif`;
  // Tunggu font siap. Kalau gagal, misalnya offline, pakai Arial.
  await document.fonts.load(font(UKURAN_TEKS), teks).catch(() => {});

  const ruang = bingkai.alas ? 40 : 0; // jarak teks ke tepi alasnya
  ctx.font = font(UKURAN_TEKS);
  const lebarAsli = ctx.measureText(teks).width;
  // Teks panjang dikecilkan supaya muat.
  const kecil = Math.min(1, (lebarMaks - ruang * 2) / lebarAsli);
  const ukuran = UKURAN_TEKS * kecil;
  const lebarTeks = lebarAsli * kecil;

  if (bingkai.alas) {
    const tinggiAlas = ukuran * 1.45;
    ctx.fillStyle = bingkai.alas;
    ctx.fillRect(
      x - lebarTeks / 2 - ruang,
      y - tinggiAlas / 2,
      lebarTeks + ruang * 2,
      tinggiAlas,
    );
  }

  ctx.font = font(ukuran);
  ctx.fillStyle = bingkai.warnaTeks;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(teks, x, y);
}

function buatKanvas(lebar, tinggi) {
  const kanvas = document.createElement("canvas");
  kanvas.width = Math.round(lebar);
  kanvas.height = Math.round(tinggi);
  return kanvas;
}

async function muatGambar(alamat) {
  const gambar = new Image();
  gambar.src = alamat;
  await gambar.decode();
  return gambar;
}
