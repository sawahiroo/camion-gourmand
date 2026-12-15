import { menu, NOM, SLOGAN } from "./data/menu.js";
import { CATEGORIES } from "./utils/menu.js";
import Entete from "./components/Entete.jsx";
import SectionMenu from "./components/SectionMenu.jsx";
import {useState} from "react";

function App() {
  const [afficherVege, setAfficherVege] = useState(false);
  const vegePlats = menu.filter((p) => p.vegetarien === true)
  return (
    <main>
      <Entete nom={NOM} slogan={SLOGAN} />
      <button onClick={() => setAfficherVege(!afficherVege)}>
        {afficherVege ? "Masquer les plats non végétarien" : "Afficher les plats non végétarien"}
      </button>
      {!afficherVege ? CATEGORIES.map(({ id, titre }) => (
        <SectionMenu key={id} titre={titre} plats={vegePlats.filter((p) => p.categorie === id)} />
      )) : CATEGORIES.map(({ id, titre }) => (
          <SectionMenu key={id} titre={titre} plats={menu.filter((p) => p.categorie === id)} />
      )) }
    </main>
  );
}

export default App;
