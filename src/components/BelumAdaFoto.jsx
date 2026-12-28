import { Link } from "react-router";
import Header from "./Header";
import "./SegeraHadir.css";

function BelumAdaFoto() {
  return (
    <>
      <Header />
      <main className="segera">
        <h1>Fotonya belum lengkap</h1>
        <p>Ambil foto dulu, baru kita hias.</p>
        <Link to="/mulai" className="tombol tombol-merah">
          Mulai foto
        </Link>
      </main>
    </>
  );
}

export default BelumAdaFoto;
