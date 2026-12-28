// Menghitung filter piksel demi piksel, supaya hasil unduhan
// sama di semua browser, termasuk Safari di iPhone.
// Rumusnya mengikuti filter CSS dengan nama yang sama.

// Setiap warna baru dihitung dari merah, hijau, biru lama, lalu ditambah geser.
function matriks(nama, n) {
  if (nama === "brightness") {
    return { m: [n, 0, 0, 0, n, 0, 0, 0, n], geser: 0 };
  }
  if (nama === "contrast") {
    return { m: [n, 0, 0, 0, n, 0, 0, 0, n], geser: 127.5 * (1 - n) };
  }
  if (nama === "sepia") {
    const s = 1 - n;
    return {
      m: [
        0.393 + 0.607 * s, 0.769 - 0.769 * s, 0.189 - 0.189 * s,
        0.349 - 0.349 * s, 0.686 + 0.314 * s, 0.168 - 0.168 * s,
        0.272 - 0.272 * s, 0.534 - 0.534 * s, 0.131 + 0.869 * s,
      ],
      geser: 0,
    };
  }
  // saturate(0) sama dengan grayscale(1)
  const s = nama === "grayscale" ? 1 - n : n;
  return {
    m: [
      0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s,
      0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s,
      0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s,
    ],
    geser: 0,
  };
}

// "data" berisi angka merah, hijau, biru, transparansi untuk setiap piksel.
export function terapkanFilter(data, langkah) {
  for (const [nama, nilai] of langkah) {
    const { m, geser } = matriks(nama, nilai);
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      data[i] = m[0] * r + m[1] * g + m[2] * b + geser;
      data[i + 1] = m[3] * r + m[4] * g + m[5] * b + geser;
      data[i + 2] = m[6] * r + m[7] * g + m[8] * b + geser;
    }
  }
}
