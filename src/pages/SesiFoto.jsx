import { useState } from "react";
import { Link } from "react-router";
import KameraBermasalah from "../components/KameraBermasalah";
import { useKamera } from "../hooks/useKamera";
import { daftarFilter, filterKeCss } from "../data/filter";
import { fotoDariFile, fotoDariVideo } from "../utils/foto";
import "./SesiFoto.css";

const tunggu = (milidetik) =>
  new Promise((selesai) => setTimeout(selesai, milidetik));

function SesiFoto({
  tataLetak,
  hitungMundur,
  foto,
  setFoto,
  filter,
  setFilter,
}) {
  const kamera = useKamera();
  const { videoRef } = kamera;

  // Nomor foto yang sedang dipilih. Foto pertama bernomor 0.
  const [dipilih, setDipilih] = useState(() => cariKosong(foto, 0));
  const [hitung, setHitung] = useState(0);
  const [pesan, setPesan] = useState("");

  const nomor = dipilih + 1;
  const sedangHitung = hitung > 0;
  const lengkap = foto.every(Boolean);
  // Hanya mengubah tampilan. Foto aslinya tetap tersimpan tanpa filter.
  const gayaFilter = { filter: filterKeCss(filter) };
  const kameraSiap = kamera.status === "siap";
  const bermasalah = !kameraSiap && kamera.status !== "memuat";
  // Foto yang sudah diambil ditampilkan, kecuali saat sedang diulang.
  const fotoTampil = sedangHitung ? null : foto[dipilih];

  async function jepret() {
    if (sedangHitung || !kameraSiap) return;
    setPesan("");

    for (let detik = hitungMundur; detik > 0; detik--) {
      setHitung(detik);
      await tunggu(1000);
    }
    setHitung(0);

    // Kosong kalau pengguna sudah pindah halaman.
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;

    const fotoBaru = [...foto];
    fotoBaru[dipilih] = fotoDariVideo(video, kamera.cermin);
    setFoto(fotoBaru);
    setDipilih(cariKosong(fotoBaru, dipilih));
  }

  async function unggah(event) {
    const file = [...event.target.files];
    event.target.value = "";
    if (file.length === 0) return;
    setPesan("");

    const fotoBaru = [...foto];
    let tujuan = dipilih;
    let gagal = 0;

    for (const satuFile of file) {
      try {
        const hasil = await fotoDariFile(satuFile);
        fotoBaru[tujuan] = hasil;
      } catch {
        gagal++;
        continue;
      }
      const kosong = fotoBaru.findIndex((isi) => !isi);
      if (kosong === -1) break;
      tujuan = kosong;
    }

    setFoto(fotoBaru);
    setDipilih(cariKosong(fotoBaru, dipilih));
    if (gagal > 0) {
      setPesan(`${gagal} file tidak bisa dibaca. Coba pakai JPG atau PNG.`);
    }
  }

  const tombolUnggah = (
    <label className="tombol tombol-merah unggah">
      Unggah foto
      <input type="file" accept="image/*" multiple onChange={unggah} />
    </label>
  );

  return (
    <div className="sesi">
      <header className="sesi-kepala">
        <Link to="/mulai">Kembali</Link>
        <strong>
          {lengkap && !sedangHitung
            ? "Tinjau foto"
            : `Foto ${nomor} dari ${foto.length}`}
        </strong>
        <span>{tataLetak.nama}</span>
      </header>

      <main className="sesi-isi">
        <div className="sesi-utama">
          <div
            className={
              bermasalah && !fotoTampil ? "layar layar-masalah" : "layar"
            }
          >
            <video
              ref={videoRef}
              className={kamera.cermin ? "cermin" : ""}
              hidden={!kameraSiap}
              style={gayaFilter}
              autoPlay
              playsInline
              muted
            />

            {kamera.status === "memuat" && !fotoTampil && (
              <p className="layar-memuat">
                Menyalakan kamera. Klik Izinkan kalau browser bertanya.
              </p>
            )}

            {bermasalah && !fotoTampil && (
              <KameraBermasalah
                status={kamera.status}
                cobaLagi={kamera.cobaLagi}
              >
                {tombolUnggah}
              </KameraBermasalah>
            )}

            {fotoTampil && (
              <>
                <img
                  src={fotoTampil}
                  alt={`Hasil foto ${nomor}`}
                  style={gayaFilter}
                />
                <span className="layar-label">Foto {nomor}</span>
              </>
            )}

            {sedangHitung && (
              <span className="layar-hitung" role="status">
                {hitung}
              </span>
            )}

            {kameraSiap &&
              kamera.bisaGanti &&
              !fotoTampil &&
              !sedangHitung && (
                <button
                  type="button"
                  className="layar-ganti"
                  onClick={kamera.gantiKamera}
                >
                  Ganti kamera
                </button>
              )}
          </div>

          <div className="sesi-filter" role="group" aria-label="Filter">
            {daftarFilter.map((pilihan) => (
              <button
                key={pilihan.id}
                type="button"
                className="filter-tombol"
                aria-pressed={pilihan.id === filter.id}
                onClick={() => setFilter(pilihan)}
              >
                {pilihan.nama}
              </button>
            ))}
          </div>

          <div className="sesi-tombol">
            {kameraSiap && (
              <button
                type="button"
                className={
                  foto[dipilih]
                    ? "tombol tombol-besar tombol-garis-putih"
                    : "tombol tombol-besar tombol-merah"
                }
                aria-disabled={sedangHitung}
                onClick={jepret}
                autoFocus
              >
                {sedangHitung
                  ? "Bersiap..."
                  : foto[dipilih]
                    ? `Ulangi foto ${nomor}`
                    : `Jepret foto ${nomor}`}
              </button>
            )}
            {lengkap && !sedangHitung && (
              <Link to="/hias" className="tombol tombol-besar tombol-merah">
                Lanjut hias
              </Link>
            )}
          </div>

          <p className="sesi-petunjuk">
            {lengkap
              ? "Pilih foto yang mau diulang. Foto lain tidak berubah."
              : kameraSiap && !sedangHitung && "Tekan tombol jepret atau spasi."}{" "}
            {!sedangHitung && (kameraSiap || fotoTampil) && (
              <label className="unggah unggah-tautan">
                {foto[dipilih] ? "Ganti dari galeri" : "Unggah dari galeri"}
                <input
                  type="file"
                  accept="image/*"
                  multiple={!foto[dipilih]}
                  onChange={unggah}
                />
              </label>
            )}
          </p>
          {pesan && (
            <p className="sesi-pesan" role="alert">
              {pesan}
            </p>
          )}
        </div>

        <div className="sesi-daftar">
          {foto.map((gambar, urutan) => (
            <button
              key={urutan}
              type="button"
              className="kotak-foto"
              aria-pressed={urutan === dipilih}
              aria-label={`Foto ${urutan + 1}${gambar ? "" : ", belum diambil"}`}
              disabled={sedangHitung}
              onClick={() => setDipilih(urutan)}
            >
              {gambar ? (
                <img src={gambar} alt="" style={gayaFilter} />
              ) : (
                `Foto ${urutan + 1}`
              )}
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}

// Mencari foto pertama yang belum terisi. Kalau semua terisi, pakai cadangan.
function cariKosong(daftar, cadangan) {
  const posisi = daftar.findIndex((isi) => !isi);
  return posisi === -1 ? cadangan : posisi;
}

export default SesiFoto;
