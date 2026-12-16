import { useState } from "react";
import { formaterPrix } from "../utils/menu.js";

function CartePlat({ plat }) {
    const [quantite, setQuantite] = useState(0);
    const { nom, description, prix, vegetarien, epuise } = plat;

    const diminuer = () => setQuantite((q) => Math.max(0, q - 1));
    const augmenter = () => setQuantite((q) => q + 1);

    return (
        <article className={`carte ${epuise ? "epuise" : ""}`.trim()}>
            {(vegetarien || epuise) && (
                <div className="badges">
                    {vegetarien && <span className="badge badge-vege">Végétarien</span>}
                    {epuise && <span className="badge badge-epuise">Épuisé</span>}
                </div>
            )}

            <h3>{nom}</h3>
            <p className="description">{description}</p>
            <p className="prix">{formaterPrix(prix)}</p>

            <div className="quantite">
                <button
                    type="button"
                    onClick={diminuer}
                    disabled={quantite === 0 || epuise}
                    aria-label="Diminuer la quantité"
                >
                    −
                </button>

                <span>{quantite}</span>

                <button
                    type="button"
                    onClick={augmenter}
                    disabled={epuise}
                    aria-label="Augmenter la quantité"
                >
                    +
                </button>
            </div>

            {epuise && <p className="message-epuise">Plat épuisé</p>}
        </article>
    );
}

export default CartePlat;