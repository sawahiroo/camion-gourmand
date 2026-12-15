import { formaterPrix } from "../utils/menu.js";
import {useState} from "react";
function CartePlat({ plat }) {
  const [quantite, setQuantite] = useState(0);
  const { nom, description, prix, vegetarien, epuise } = plat;

  return (
    <article className={epuise ? "carte epuise" : "carte"}>
      <div>
        {vegetarien && <span className="badge badge-vege">Végétarien</span>}
        {epuise && <span className="badge badge-epuise">Épuisé</span>}
      </div>
      <h3>{nom}</h3>
      <p className="description">{description}</p>
      <p className="prix">{formaterPrix(prix)}</p>
      <button
        onClick={() => setQuantite(quantite - 1)}
        disabled={quantite === 0}
      >
        −
      </button>

      <span>{quantite}</span>

      <button
        onClick={() => setQuantite(quantite + 1)}
        disabled={plat.epuise}
      >
        +
      </button>

      {plat.epuise && <p>Plat épuisé</p>}      
      
      




    </article>
  );
}

export default CartePlat;
