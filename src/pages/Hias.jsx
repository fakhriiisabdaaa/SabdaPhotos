import { useState } from "react";
import { Link } from "react-router";
import BelumAdaFoto from "../components/BelumAdaFoto";
import Header from "../components/Header";
import PilihanTab from "../components/PilihanTab";
import { daftarBingkai, gayaBingkai } from "../data/bingkai";
import { daftarFilter, filterKeCss } from "../data/filter";
import { useStrip } from "../hooks/useStrip";
import "./Hias.css";

// Tab hanya tampil di HP. Di laptop semua pilihan terlihat sekaligus.
const daftarTab = [
  { id: "bingkai", nama: "Bingkai" },
  { id: "filter", nama: "Filter" },
  { id: "teks", nama: "Teks" },
];

function Hias({ foto, tataLetak, filter, setFilter, hiasan, setHiasan }) {
  const [tab, setTab] = useState("bingkai");
  const strip = useStrip({ foto, tataLetak, filter, hiasan, skala: 0.4 });

  if (!foto.every(Boolean)) return <BelumAdaFoto />;

  // Mengubah satu bagian hiasan, bagian lainnya tetap.
  function ubah(perubahan) {
    setHiasan({ ...hiasan, ...perubahan });
  }

  const kelas = (id) => `hias-bagian ${tab === id ? "hias-aktif" : ""}`;

  return (
    <div className="hias">
      <Header langkah={3} />
      <main className="hias-isi">
        <div className={`hias-strip hias-kolom-${tataLetak.kolom}`}>
          {strip.alamat ? (
            <img src={strip.alamat} alt="Pratinjau strip kamu" />
          ) : (
            <p role="status">
              {strip.gagal ? "Strip gagal disusun." : "Menyusun strip..."}
            </p>
          )}
        </div>

        <div className="hias-panel">
          <h1>Hias strip kamu</h1>

          <div className="hias-tab">
            <PilihanTab daftar={daftarTab} aktif={tab} onPilih={setTab} />
          </div>

          <section className={kelas("bingkai")}>
            <h2>Bingkai polos</h2>
            <DaftarBingkai
              jenis="polos"
              dipilih={hiasan.bingkai}
              onPilih={(bingkai) => ubah({ bingkai })}
            />
            <h2>Bingkai bertema</h2>
            <DaftarBingkai
              jenis="tema"
              dipilih={hiasan.bingkai}
              onPilih={(bingkai) => ubah({ bingkai })}
            />
          </section>

          <section className={kelas("filter")}>
            <h2>Filter</h2>
            <div className="hias-filter">
              {daftarFilter.map((pilihan) => (
                <button
                  key={pilihan.id}
                  type="button"
                  aria-pressed={pilihan.id === filter.id}
                  onClick={() => setFilter(pilihan)}
                >
                  <img
                    src={foto[0]}
                    alt=""
                    style={{ filter: filterKeCss(pilihan) }}
                  />
                  {pilihan.nama}
                </button>
              ))}
            </div>
          </section>

          <section className={kelas("teks")}>
            <div className="hias-form">
              <label>
                Teks di bawah foto
                <input
                  type="text"
                  maxLength={24}
                  value={hiasan.teks}
                  onChange={(event) => ubah({ teks: event.target.value })}
                />
              </label>
              <label>
                Tanggal
                <input
                  type="date"
                  value={hiasan.tanggal}
                  onChange={(event) => ubah({ tanggal: event.target.value })}
                />
              </label>
            </div>
            <label className="hias-centang">
              <input
                type="checkbox"
                checked={hiasan.tampilTanggal}
                onChange={(event) =>
                  ubah({ tampilTanggal: event.target.checked })
                }
              />
              Tampilkan tanggal di strip
            </label>
          </section>

          <div className="hias-tombol">
            <Link to="/hasil" className="tombol tombol-besar tombol-merah">
              Lihat hasil
            </Link>
            <Link to="/foto" className="tombol tombol-besar tombol-garis">
              Kembali ke foto
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

function DaftarBingkai({ jenis, dipilih, onPilih }) {
  return (
    <div className={`hias-bingkai hias-${jenis}`}>
      {daftarBingkai
        .filter((bingkai) => bingkai.jenis === jenis)
        .map((bingkai) => (
          <button
            key={bingkai.id}
            type="button"
            aria-pressed={bingkai.id === dipilih.id}
            onClick={() => onPilih(bingkai)}
          >
            <span className="contoh" style={gayaBingkai(bingkai, 12)} />
            {bingkai.nama}
          </button>
        ))}
    </div>
  );
}

export default Hias;
