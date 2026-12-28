import { useEffect } from "react";

// Meminta browser bertanya dulu sebelum halaman di-refresh atau ditutup.
// Kalimatnya ditentukan browser dan tidak bisa kita ganti.
export function usePeringatanKeluar(aktif) {
  useEffect(() => {
    if (!aktif) return;

    function tahan(event) {
      event.preventDefault();
      event.returnValue = true; // untuk browser versi lama
    }

    window.addEventListener("beforeunload", tahan);
    return () => window.removeEventListener("beforeunload", tahan);
  }, [aktif]);
}
