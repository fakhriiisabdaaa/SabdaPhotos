import { useEffect, useRef, useState } from "react";

// Mengurus semua hal tentang kamera: menyalakan, mengganti, dan mematikan.
// status: "memuat", "siap", "ditolak", "tidakAda", atau "gagal"
export function useKamera() {
  const videoRef = useRef(null);
  const [status, setStatus] = useState("memuat");
  const [cermin, setCermin] = useState(true);
  const [daftarKamera, setDaftarKamera] = useState([]);
  const [idAktif, setIdAktif] = useState(null);
  // Setiap "permintaan" berubah, kamera dinyalakan ulang.
  const [permintaan, setPermintaan] = useState({ id: null });

  useEffect(() => {
    let batal = false;
    let aliran = null;

    async function nyalakan() {
      try {
        if (!navigator.mediaDevices) throw new Error("Kamera tidak didukung");

        aliran = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            width: { ideal: 1920 },
            height: { ideal: 1080 },
            ...(permintaan.id
              ? { deviceId: { exact: permintaan.id } }
              : { facingMode: "user" }),
          },
        });

        // Halaman keburu ditutup saat menunggu izin.
        if (batal) {
          matikan(aliran);
          return;
        }

        videoRef.current.srcObject = aliran;
        const info = aliran.getVideoTracks()[0].getSettings();
        const semua = await navigator.mediaDevices.enumerateDevices();
        if (batal) return;

        setDaftarKamera(semua.filter((alat) => alat.kind === "videoinput"));
        setIdAktif(info.deviceId);
        // Kamera depan dibalik seperti cermin, kamera belakang tidak.
        setCermin(info.facingMode !== "environment");
        setStatus("siap");
      } catch (error) {
        if (batal) return;
        if (error.name === "NotAllowedError") setStatus("ditolak");
        else if (error.name === "NotFoundError") setStatus("tidakAda");
        else setStatus("gagal");
      }
    }

    nyalakan();

    // Dijalankan saat pindah halaman: lampu kamera ikut mati.
    return () => {
      batal = true;
      matikan(aliran);
    };
  }, [permintaan]);

  function cobaLagi() {
    setStatus("memuat");
    setPermintaan({ id: null });
  }

  function gantiKamera() {
    const posisi = daftarKamera.findIndex((k) => k.deviceId === idAktif);
    const berikutnya = daftarKamera[(posisi + 1) % daftarKamera.length];
    setStatus("memuat");
    setPermintaan({ id: berikutnya.deviceId });
  }

  return {
    videoRef,
    status,
    cermin,
    bisaGanti: daftarKamera.length > 1,
    cobaLagi,
    gantiKamera,
  };
}

function matikan(aliran) {
  aliran?.getTracks().forEach((track) => track.stop());
}
