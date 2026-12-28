import { Link } from "react-router";
import bertanya from "../assets/bertanya.svg";
import "./Faq.css";

function Faq() {
  return (
    <section className="faq">
      <div className="faq-isi">
        <h2>Yang sering ditanyakan</h2>

        <div className="faq-obrolan">
          <h3 className="tanya">Fotoku disimpan di server?</h3>
          <p className="jawab">
            Tidak. Foto diproses di browser dan hilang saat halaman ditutup,
            jadi unduh dulu sebelum pergi.
          </p>

          <h3 className="tanya">Kameraku tidak menyala, bagaimana?</h3>
          <p className="jawab">
            Izinkan kamera di pengaturan browser, atau unggah foto dari galeri.{" "}
            <Link to="/privasi">Lihat caranya</Link>
          </p>

          <h3 className="tanya">Benar-benar gratis?</h3>
          <p className="jawab">
            Ya. Semua bingkai dan filter gratis, tanpa akun.
          </p>
        </div>

        <img
          className="faq-gambar"
          src={bertanya}
          alt="Dua sahabat sedang bertanya"
        />
      </div>
    </section>
  );
}

export default Faq;
