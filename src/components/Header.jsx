import { Link } from "react-router";
import "./Header.css";

// Kalau "langkah" diisi, menu diganti tulisan langkah, misalnya "Langkah 1 dari 4".
function Header({ langkah }) {
  return (
    <header className="header">
      <Link to="/" className="logo">
        <img src="/favicon.svg" alt="" className="logo-ikon" />
        SabdaPhotos
      </Link>
      {langkah ? (
        <span className="header-langkah">Langkah {langkah} dari 4</span>
      ) : (
        <nav className="menu">
          <Link to="/bingkai">Bingkai</Link>
          <Link to="/#cara" className="hanya-laptop">
            Cara pakai
          </Link>
          <Link to="/mulai" className="tombol tombol-hitam hanya-laptop">
            Mulai foto
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
