import "./StripFoto.css";

// Satu photo strip. Isinya ditentukan oleh yang memanggil:
// foto = daftar gambar, teks = tulisan di bawah, warna = "merah" atau "putih",
// hitamPutih = true kalau fotonya mau dibuat hitam putih.
function StripFoto({ foto, teks, warna, hitamPutih = false }) {
  return (
    <div className={`strip strip-${warna}`}>
      {foto.map((gambar) => (
        <img
          key={gambar}
          src={gambar}
          alt=""
          className={hitamPutih ? "hitam-putih" : ""}
        />
      ))}
      <p className="strip-teks">{teks}</p>
    </div>
  );
}

export default StripFoto;
