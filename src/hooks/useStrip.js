import { useEffect, useState } from "react";
import { susunStrip } from "../utils/strip";
import { tanggalPendek } from "../utils/tanggal";

// Menyusun strip setiap kali foto atau hiasannya berubah.
// Hasilnya alamat gambar yang bisa dipakai di <img> atau tautan unduh.
export function useStrip({ foto, tataLetak, filter, hiasan, skala }) {
  const [alamat, setAlamat] = useState(null);
  const [gagal, setGagal] = useState(false);
  const { bingkai, teks, tanggal, tampilTanggal } = hiasan;
  const lengkap = foto.every(Boolean);

  useEffect(() => {
    if (!lengkap) return;
    let batal = false;

    async function susun() {
      try {
        const isiTeks = [teks.trim(), tampilTanggal && tanggalPendek(tanggal)]
          .filter(Boolean)
          .join(" ");
        const kanvas = await susunStrip({
          foto,
          tataLetak,
          filter,
          bingkai,
          teks: isiTeks,
          skala,
        });
        const file = await new Promise((selesai) =>
          kanvas.toBlob(selesai, "image/png"),
        );
        // Sudah ada perubahan yang lebih baru, hasil ini tidak dipakai.
        if (batal) return;
        setGagal(false);
        setAlamat(URL.createObjectURL(file));
      } catch {
        if (!batal) setGagal(true);
      }
    }

    susun();
    return () => {
      batal = true;
    };
  }, [
    lengkap,
    foto,
    tataLetak,
    filter,
    bingkai,
    teks,
    tanggal,
    tampilTanggal,
    skala,
  ]);

  // Gambar lama dibuang dari memori setelah diganti yang baru.
  useEffect(() => {
    return () => {
      if (alamat) URL.revokeObjectURL(alamat);
    };
  }, [alamat]);

  return { alamat, gagal };
}
