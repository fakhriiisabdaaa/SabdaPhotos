import { useState } from "react";
import { Link } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import KartuBingkai from "../components/KartuBingkai";
import PilihanTab from "../components/PilihanTab";
import { daftarBingkai } from "../data/bingkai";
import "./GaleriBingkai.css";

const daftarJenis = [
  { id: "semua", nama: "Semua" },
  { id: "polos", nama: "Polos" },
  { id: "tema", nama: "Bertema" },
];

function GaleriBingkai({ pilihBingkai }) {
  const [jenis, setJenis] = useState("semua");
  const tampil = daftarBingkai.filter(
    (bingkai) => jenis === "semua" || bingkai.jenis === jenis,
  );

  return (
    <>
      <Header />
      <main className="galeri">
        <div className="galeri-kepala">
          <div>
            <h1>Pilih bingkai favoritmu</h1>
            <p>Semuanya gratis dan bisa diganti lagi setelah foto.</p>
          </div>
          <PilihanTab daftar={daftarJenis} aktif={jenis} onPilih={setJenis} />
        </div>
        <div className="galeri-daftar">
          {tampil.map((bingkai) => (
            <Link
              key={bingkai.id}
              to="/mulai"
              onClick={() => pilihBingkai(bingkai)}
            >
              <KartuBingkai bingkai={bingkai} />
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default GaleriBingkai;
