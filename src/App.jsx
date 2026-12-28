import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import GulirHalaman from "./components/GulirHalaman";
import Beranda from "./pages/Beranda";
import TataLetak from "./pages/TataLetak";
import SesiFoto from "./pages/SesiFoto";
import Hias from "./pages/Hias";
import Hasil from "./pages/Hasil";
import GaleriBingkai from "./pages/GaleriBingkai";
import Privasi from "./pages/Privasi";
import TidakDitemukan from "./pages/TidakDitemukan";
import { bingkaiAwal } from "./data/bingkai";
import { daftarFilter } from "./data/filter";
import { daftarTataLetak } from "./data/tataLetak";
import { usePeringatanKeluar } from "./hooks/usePeringatanKeluar";
import { tanggalHariIni } from "./utils/tanggal";

// Daftar alamat website. "path" adalah alamatnya, "element" adalah halaman yang tampil.
function App() {
  // Pilihan pengguna disimpan di sini supaya bisa dipakai semua halaman.
  const [tataLetak, setTataLetak] = useState(daftarTataLetak[2]);
  const [hitungMundur, setHitungMundur] = useState(3);
  const [filter, setFilter] = useState(daftarFilter[0]);
  const [hiasan, setHiasan] = useState(() => ({
    bingkai: bingkaiAwal,
    teks: "SabdaPhotos",
    tanggal: tanggalHariIni(),
    tampilTanggal: true,
  }));
  // Isi awalnya kosong (null) sebanyak jumlah foto, misalnya 4 kotak kosong.
  const [foto, setFoto] = useState(() => buatKosong(tataLetak.jumlah));
  const [sudahUnduh, setSudahUnduh] = useState(false);

  usePeringatanKeluar(foto.some(Boolean) && !sudahUnduh);

  // Setiap ada perubahan, strip yang terbaru dianggap belum diunduh.
  function denganPerubahan(ubah) {
    return (nilai) => {
      ubah(nilai);
      setSudahUnduh(false);
    };
  }

  // Ganti tata letak berarti mulai foto dari awal.
  function pilihTataLetak(pilihan) {
    if (pilihan.id === tataLetak.id) return;
    setTataLetak(pilihan);
    setFoto(buatKosong(pilihan.jumlah));
  }

  const ubahFilter = denganPerubahan(setFilter);
  const ubahHiasan = denganPerubahan(setHiasan);

  return (
    <BrowserRouter>
      <GulirHalaman />
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route
          path="/mulai"
          element={
            <TataLetak
              tataLetak={tataLetak}
              setTataLetak={pilihTataLetak}
              hitungMundur={hitungMundur}
              setHitungMundur={setHitungMundur}
              adaFoto={foto.some(Boolean)}
            />
          }
        />
        <Route
          path="/foto"
          element={
            <SesiFoto
              tataLetak={tataLetak}
              hitungMundur={hitungMundur}
              foto={foto}
              setFoto={denganPerubahan(setFoto)}
              filter={filter}
              setFilter={ubahFilter}
            />
          }
        />
        <Route
          path="/hias"
          element={
            <Hias
              foto={foto}
              tataLetak={tataLetak}
              filter={filter}
              setFilter={ubahFilter}
              hiasan={hiasan}
              setHiasan={ubahHiasan}
            />
          }
        />
        <Route
          path="/hasil"
          element={
            <Hasil
              foto={foto}
              tataLetak={tataLetak}
              filter={filter}
              hiasan={hiasan}
              sudahUnduh={sudahUnduh}
              setSudahUnduh={setSudahUnduh}
              mulaiUlang={() => {
                setFoto(buatKosong(tataLetak.jumlah));
                setSudahUnduh(false);
              }}
            />
          }
        />
        <Route
          path="/bingkai"
          element={
            <GaleriBingkai
              pilihBingkai={(bingkai) => ubahHiasan({ ...hiasan, bingkai })}
            />
          }
        />
        <Route path="/privasi" element={<Privasi />} />
        <Route path="*" element={<TidakDitemukan />} />
      </Routes>
    </BrowserRouter>
  );
}

function buatKosong(jumlah) {
  return Array(jumlah).fill(null);
}

export default App;
