import "./PilihanTab.css";

// Deretan tombol pilihan. "daftar" berisi { id, nama }.
function PilihanTab({ daftar, aktif, onPilih }) {
  return (
    <div className="tab" role="group">
      {daftar.map(({ id, nama }) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === aktif}
          onClick={() => onPilih(id)}
        >
          {nama}
        </button>
      ))}
    </div>
  );
}

export default PilihanTab;
