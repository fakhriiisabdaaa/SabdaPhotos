import { useEffect } from "react";
import { useLocation } from "react-router";

// Saat pindah halaman, layar kembali ke atas.
// Kalau alamatnya punya tanda #, misalnya /#cara, layar menuju bagian itu.
function GulirHalaman() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const tujuan = hash ? document.getElementById(hash.slice(1)) : null;
    if (tujuan) {
      tujuan.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);

  return null;
}

export default GulirHalaman;
