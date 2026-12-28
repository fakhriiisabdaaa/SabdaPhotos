import { useState } from "react";
import { Link, useNavigate } from "react-router";
import BelumAdaFoto from "../components/BelumAdaFoto";
import Konfirmasi from "../components/Konfirmasi";
import { useStrip } from "../hooks/useStrip";
import { namaFile } from "../utils/tanggal";
import "./Hasil.css";

function Hasil({
  foto,
  tataLetak,
  filter,
  hiasan,
  sudahUnduh,
  setSudahUnduh,
  mulaiUlang,
}) {
  const [bertanya, setBertanya] = useState(false);
  const [nama] = useState(namaFile);
  const pindahKe = useNavigate();
  const strip = useStrip({ foto, tataLetak, filter, hiasan, skala: 1 });

  if (!foto.every(Boolean)) return <BelumAdaFoto />;

  function fotoLagi() {
    // Pindah halaman dulu, baru fotonya dikosongkan.
    pindahKe("/mulai");
    mulaiUlang();
  }

  return (
    <main className="hasil">
      <div className={`hasil-strip hasil-kolom-${tataLetak.kolom}`}>
        {strip.alamat ? (
          <img src={strip.alamat} alt="Strip kamu yang sudah jadi" />
        ) : (
          <p role="status">
            {strip.gagal
              ? "Strip gagal disusun. Kembali ke Ubah hiasan, lalu coba lagi."
              : "Menyusun strip..."}
          </p>
        )}
      </div>

      <div className="hasil-panel">
        <h1>Strip kamu sudah jadi!</h1>
        <p>
          Simpan sekarang. Foto tidak disimpan di server, jadi akan hilang kalau
          halaman ditutup.
        </p>

        {strip.alamat && (
          <a
            href={strip.alamat}
            download={nama}
            className="tombol tombol-besar tombol-merah"
            onClick={() => setSudahUnduh(true)}
          >
            {sudahUnduh ? "Unduh lagi" : "Unduh PNG"}
          </a>
        )}
        <button
          type="button"
          className="tombol tombol-besar tombol-garis"
          onClick={() => (sudahUnduh ? fotoLagi() : setBertanya(true))}
        >
          Foto lagi
        </button>
        <Link to="/hias" className="hasil-ubah">
          Ubah hiasan
        </Link>
      </div>

      {bertanya && (
        <Konfirmasi
          pesan="Foto belum tersimpan, yakin mau meninggalkan halaman?"
          teksYa="Ya, foto lagi"
          onYa={fotoLagi}
          onBatal={() => setBertanya(false)}
        />
      )}
    </main>
  );
}

export default Hasil;
