import { useEffect, useRef } from "react";
import "./Konfirmasi.css";

// Kotak pertanyaan milik kita sendiri, jadi kalimatnya bebas.
function Konfirmasi({ pesan, teksYa, onYa, onBatal }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="konfirmasi"
      aria-labelledby="konfirmasi-pesan"
      onCancel={(event) => {
        event.preventDefault();
        onBatal();
      }}
    >
      <p id="konfirmasi-pesan">{pesan}</p>
      <div className="konfirmasi-tombol">
        <button type="button" className="tombol tombol-garis" onClick={onBatal}>
          Batal
        </button>
        <button type="button" className="tombol tombol-merah" onClick={onYa}>
          {teksYa}
        </button>
      </div>
    </dialog>
  );
}

export default Konfirmasi;
