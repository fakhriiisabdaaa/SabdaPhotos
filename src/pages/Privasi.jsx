import Footer from "../components/Footer";
import Header from "../components/Header";
import "./Privasi.css";

const panduan = [
  {
    judul: "Laptop: Chrome atau Edge",
    langkah: [
      "Klik ikon di sebelah kiri alamat situs.",
      "Ubah Kamera menjadi Izinkan.",
      "Muat ulang halaman.",
    ],
  },
  {
    judul: "Android: Chrome",
    langkah: [
      "Ketuk ikon di sebelah kiri alamat situs.",
      "Buka Izin, lalu aktifkan Kamera.",
      "Muat ulang halaman.",
    ],
  },
  {
    judul: "iPhone: Safari",
    langkah: [
      "Buka Pengaturan, lalu cari Safari.",
      "Pilih Kamera, lalu Izinkan.",
      "Buka lagi SabdaPhotos.",
    ],
  },
];

function Privasi() {
  return (
    <>
      <Header />
      <main className="privasi">
        <h1>
          Fotomu tetap <span>di perangkatmu.</span>
        </h1>

        <h2>Cara foto diproses</h2>
        <ul>
          <li>Kamera hanya menyala setelah kamu menekan Nyalakan kamera.</li>
          <li>
            Foto, filter, dan bingkai diolah langsung di browser, tidak dikirim
            ke server.
          </li>
          <li>
            Foto hilang saat halaman ditutup. Yang tersisa hanya PNG yang kamu
            unduh.
          </li>
        </ul>

        <h2>Cara mengizinkan kamera</h2>
        <div className="privasi-panduan">
          {panduan.map(({ judul, langkah }) => (
            <section key={judul}>
              <h3>{judul}</h3>
              <ol>
                {langkah.map((teks) => (
                  <li key={teks}>{teks}</li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default Privasi;
