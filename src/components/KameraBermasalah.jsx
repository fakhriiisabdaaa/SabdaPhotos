import "./KameraBermasalah.css";

const pesan = {
  ditolak: {
    judul: "Kamera belum diizinkan",
    langkah: [
      "Klik ikon di sebelah kiri alamat situs.",
      "Ubah Kamera menjadi Izinkan.",
      "Kembali ke sini, lalu klik Coba lagi.",
    ],
  },
  tidakAda: {
    judul: "Kamera tidak ditemukan",
    langkah: [
      "Pastikan kamera terpasang dan tidak dimatikan.",
      "Buka penutup kamera kalau ada.",
      "Kembali ke sini, lalu klik Coba lagi.",
    ],
  },
  gagal: {
    judul: "Kamera tidak bisa dibuka",
    langkah: [
      "Tutup aplikasi lain yang memakai kamera, misalnya Zoom.",
      "Kembali ke sini, lalu klik Coba lagi.",
    ],
  },
};

// "children" diisi tombol unggah dari halaman SesiFoto.
function KameraBermasalah({ status, cobaLagi, children }) {
  const { judul, langkah } = pesan[status];

  return (
    <div className="masalah">
      <div className="masalah-isi">
        <h1>{judul}</h1>
        <p>Tenang, kamu tetap bisa lanjut. Unggah foto, atau coba ini dulu:</p>
        <ol>
          {langkah.map((teks) => (
            <li key={teks}>{teks}</li>
          ))}
        </ol>
        <div className="masalah-tombol">
          {children}
          <button
            type="button"
            className="tombol tombol-garis-putih"
            onClick={cobaLagi}
          >
            Coba lagi
          </button>
        </div>
      </div>
    </div>
  );
}

export default KameraBermasalah;
