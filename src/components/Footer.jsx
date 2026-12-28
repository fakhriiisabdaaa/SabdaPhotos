import { Link } from "react-router";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-isi">
        <span>SabdaPhotos photobooth online</span>
        <Link to="/privasi">Privasi dan bantuan</Link>
        <span>Fotomu tetap di perangkatmu.</span>
      </div>
    </footer>
  );
}

export default Footer;
