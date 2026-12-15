import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import SectionMenu from "./components/SectionMenu.jsx";
import { useState } from "react";
import CartePlat from "./components/CartePlat.jsx";
function App() {
    const [afficherVege, setAfficherVege] = useState(false);
    const [afficherEpui, setAfficherEpui] = useState(false);

    const [recherche, setRecherche] = useState("");
    const termeRecherche = recherche.trim().toLowerCase();

    const platsFiltres = menu.filter((plat) => {
        if (afficherVege && !plat.vegetarien) return false;
        if (!afficherEpui && plat.epuise) return false;
        if (termeRecherche !== "") {
            const dansLeNom = plat.nom.toLowerCase().includes(termeRecherche);
            const dansLaDescription = plat.description?.toLowerCase().includes(termeRecherche);
            if (!dansLeNom && !dansLaDescription) return false;
        }
        return true;
    });

    return (
        <main>
            <Entete nom={NOM} slogan={SLOGAN} />
            <div className="filtres">
                <input
                    type="search"
                    placeholder="Rechercher un plat ou un ingrédient..."
                    value={recherche}
                    onChange={(e) => setRecherche(e.target.value)}
                />
                <button onClick={() => setAfficherVege(!afficherVege)}>
                    {afficherVege ? "Voir tout le menu" : "Végétarien uniquement"}
                </button>
                <button onClick={() => setAfficherEpui(!afficherEpui)}>
                    {afficherEpui ? "Masquer les plats épuisés" : "Afficher les plats épuisés"}
                </button>
            </div>
            {platsFiltres.length === 0 ? (
                <p>Aucun plat ne correspond à votre recherche.</p>
            ) : (
                CATEGORIES.map(({ id, titre }) => {
                    const platsDeLaCategorie = platsFiltres.filter((p) => p.categorie === id);
                    if (platsDeLaCategorie.length === 0) return null;
                    return (
                        <SectionMenu key={id} titre={titre} plats={platsDeLaCategorie}/>
                    );
                })
            )}

        {menu.map((p) => (
        p.categorie === "plat" ?  <CartePlat plat = {p} />  : null  
      ))}

        </main>
    );
}

export default App;
