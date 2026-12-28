import { Link } from "react-router";
import Header from "../components/Header";
import "../components/SegeraHadir.css";

function TidakDitemukan() {
  return (
    <>
      <Header />
      <main className="segera">
        <h1>Halaman tidak ditemukan</h1>
        <p>Alamatnya mungkin salah ketik.</p>
        <Link to="/" className="tombol tombol-merah">
          Kembali ke Beranda
        </Link>
      </main>
    </>
  );
}

export default TidakDitemukan;
