import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import SectionMenu from "./components/SectionMenu.jsx";
import {useState} from "react";

function App() {
    const [afficherVege, setAfficherVege] = useState(false);
    const [afficherEpui, setAfficherEpui] = useState(false);

    const platsFiltres = menu.filter((plat) => {
        if (afficherVege && !plat.vegetarien) return false;
        if (!afficherEpui && plat.epuise) return false;
        return true;
    });

    return (
        <main>
            <Entete nom={NOM} slogan={SLOGAN} />
            <div className="filtres">
                <button onClick={() => setAfficherVege(!afficherVege)}>
                    {afficherVege ? "Voir tout le menu" : "Végétarien uniquement"}
                </button>
                <button onClick={() => setAfficherEpui(!afficherEpui)}>
                    {afficherEpui ? "Masquer les plats épuisés" : "Afficher les plats épuisés"}
                </button>
            </div>
            {CATEGORIES.map(({ id, titre }) => {
                const platsDeLaCategorie = platsFiltres.filter((p) => p.categorie === id);
                if (platsDeLaCategorie.length === 0) return null;
                return (
                    <SectionMenu key={id} titre={titre} plats={platsDeLaCategorie}/>
                );
            })}
        </main>
    );
}

export default App;
