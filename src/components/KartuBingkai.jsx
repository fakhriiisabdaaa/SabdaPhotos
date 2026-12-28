import { gayaBingkai } from "../data/bingkai";
import "./KartuBingkai.css";

function KartuBingkai({ bingkai }) {
  return (
    <div>
      <div className="bingkai" style={gayaBingkai(bingkai)}>
        <img src={bingkai.contoh} alt={`Contoh bingkai ${bingkai.nama}`} />
      </div>
      <h3 className="bingkai-nama">{bingkai.nama}</h3>
    </div>
  );
}

export default KartuBingkai;
