import { useState } from "react";
import { Link } from "react-router";
import Header from "../components/Header";
import Konfirmasi from "../components/Konfirmasi";
import { daftarTataLetak, daftarHitungMundur } from "../data/tataLetak";
import "./TataLetak.css";

function TataLetak({
  tataLetak,
  setTataLetak,
  hitungMundur,
  setHitungMundur,
  adaFoto,
}) {
  // Tata letak yang menunggu persetujuan, karena akan menghapus foto.
  const [calon, setCalon] = useState(null);

  function pilih(pilihan) {
    if (adaFoto && pilihan.id !== tataLetak.id) setCalon(pilihan);
    else setTataLetak(pilihan);
  }

  return (
    <div className="tata">
      <Header langkah={1} />
      <main className="tata-isi">
        <Link to="/" className="tata-kembali">
          Kembali
        </Link>
        <h1>Mau tata letak yang mana?</h1>

        <div className="tata-daftar">
          {daftarTataLetak.map((pilihan) => (
            <button
              key={pilihan.id}
              type="button"
              className="tata-kartu"
              aria-pressed={pilihan.id === tataLetak.id}
              onClick={() => pilih(pilihan)}
            >
              <span className="tata-contoh">
                <span className={`mini mini-kolom-${pilihan.kolom}`}>
                  {Array.from({ length: pilihan.jumlah }, (_, nomor) => (
                    <span key={nomor} className="mini-foto" />
                  ))}
                </span>
              </span>
              <span className="tata-nama">{pilihan.nama}</span>
              <span className="tata-jumlah">{pilihan.jumlah} kali jepret</span>
            </button>
          ))}
        </div>

        <div className="tata-bawah">
          <div className="waktu">
            <span className="waktu-judul">Hitung mundur</span>
            {daftarHitungMundur.map((detik) => (
              <button
                key={detik}
                type="button"
                className="waktu-tombol"
                aria-pressed={detik === hitungMundur}
                onClick={() => setHitungMundur(detik)}
              >
                {detik} dtk
              </button>
            ))}
          </div>

          <Link to="/foto" className="tombol tombol-merah tombol-besar">
            Nyalakan kamera
          </Link>
        </div>
      </main>

      {calon && (
        <Konfirmasi
          pesan="Ganti tata letak akan menghapus foto yang sudah diambil. Lanjutkan?"
          teksYa="Ya, ganti"
          onYa={() => {
            setTataLetak(calon);
            setCalon(null);
          }}
          onBatal={() => setCalon(null)}
        />
      )}
    </div>
  );
}

export default TataLetak;
