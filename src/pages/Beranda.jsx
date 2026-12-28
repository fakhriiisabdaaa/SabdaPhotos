import { Link } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import StripFoto from "../components/StripFoto";
import KartuBingkai from "../components/KartuBingkai";
import Faq from "../components/Faq";
import { daftarBingkai } from "../data/bingkai";
import senyum from "../assets/pose-senyum.svg";
import tertawa from "../assets/pose-tertawa.svg";
import duaJari from "../assets/pose-dua-jari.svg";
import terkejut from "../assets/pose-terkejut.svg";
import "./Beranda.css";

const langkah = [
  { judul: "Pilih tata letak", isi: "Strip 2, 3, 4 foto, atau grid 2×2." },
  {
    judul: "Berpose",
    isi: "Satu kali jepret untuk satu foto. Kurang pas? Ulangi foto itu saja.",
  },
  {
    judul: "Hias dan unduh",
    isi: "Ganti bingkai, filter, dan teks, lalu simpan PNG.",
  },
];

function Beranda() {
  return (
    <>
      <Header />
      <main>
        <section className="pembuka">
          <div className="pembuka-teks">
            <h1>
              Photobooth di <span className="hanya-laptop">browser</span>
              <span className="hanya-hp">HP</span> kamu.{" "}
              <span className="merah">Senyum!</span>
            </h1>
            <p className="pembuka-isi">
              Foto sendiri atau bareng teman, pilih bingkai favorit, lalu unduh
              photo strip. Tanpa daftar, tanpa instal aplikasi.
            </p>
            <div className="pembuka-tombol">
              <Link to="/mulai" className="tombol tombol-merah tombol-besar">
                Mulai foto gratis
              </Link>
              <Link to="/bingkai" className="tombol tombol-garis tombol-besar">
                Lihat bingkai
              </Link>
            </div>
            <p className="pembuka-catatan">
              Fotomu diproses di perangkatmu dan tidak diunggah.
            </p>
          </div>

          <div className="pembuka-strip">
            <StripFoto
              foto={[senyum, tertawa, duaJari, terkejut]}
              teks="SabdaPhotos 27.12.26"
              warna="merah"
            />
            <StripFoto
              foto={[terkejut, duaJari, senyum, tertawa]}
              teks="best day"
              warna="putih"
              hitamPutih
            />
          </div>
        </section>

        <section id="cara" className="cara">
          <div className="cara-isi">
            {langkah.map((item, nomor) => (
              <div className="cara-langkah" key={item.judul}>
                <span className="cara-nomor">{nomor + 1}</span>
                <div>
                  <h2>{item.judul}</h2>
                  <p>{item.isi}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="populer">
          <div className="populer-kepala">
            <h2>Bingkai populer</h2>
            <Link to="/bingkai">Lihat semua bingkai</Link>
          </div>
          <div className="populer-daftar">
            {daftarBingkai
              .filter((bingkai) => bingkai.jenis === "tema")
              .map((bingkai) => (
                <KartuBingkai key={bingkai.id} bingkai={bingkai} />
              ))}
          </div>
        </section>

        <Faq />
      </main>
      <Footer />
    </>
  );
}

export default Beranda;
