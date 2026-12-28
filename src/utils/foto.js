// Semua foto disimpan dengan ukuran dan rasio yang sama, yaitu 4:3.
const LEBAR = 1080;
const TINGGI = 810;

// Memotong bagian tengah gambar menjadi 4:3, lalu mengubahnya menjadi JPEG.
function potong(sumber, lebarAsli, tinggiAsli, cermin) {
  const kanvas = document.createElement("canvas");
  kanvas.width = LEBAR;
  kanvas.height = TINGGI;
  const ctx = kanvas.getContext("2d");

  const skala = Math.max(LEBAR / lebarAsli, TINGGI / tinggiAsli);
  const lebar = lebarAsli * skala;
  const tinggi = tinggiAsli * skala;

  // Latar putih, untuk gambar PNG yang transparan.
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, LEBAR, TINGGI);

  if (cermin) {
    ctx.translate(LEBAR, 0);
    ctx.scale(-1, 1);
  }
  ctx.drawImage(
    sumber,
    (LEBAR - lebar) / 2,
    (TINGGI - tinggi) / 2,
    lebar,
    tinggi,
  );

  return kanvas.toDataURL("image/jpeg", 0.92);
}

// Mengambil satu foto dari video kamera.
export function fotoDariVideo(video, cermin) {
  return potong(video, video.videoWidth, video.videoHeight, cermin);
}

// Membaca foto yang diunggah dari galeri.
export async function fotoDariFile(file) {
  const alamat = URL.createObjectURL(file);
  try {
    const gambar = new Image();
    gambar.src = alamat;
    await gambar.decode();
    return potong(gambar, gambar.naturalWidth, gambar.naturalHeight, false);
  } finally {
    URL.revokeObjectURL(alamat);
  }
}
