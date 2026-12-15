# Q1 Dessinez l’arbre des composants (qui affiche qui), et donnez, pour chaque composant, ses props et leur type.
>index.html
> 
> |------main.jsx
> 
>|------|------App.jsx
>
>|------|------|------SectionMenu.jsx ({ titre, plats })
>
>|------|------|------Entete.jsx ({ nom, slogan })


# Q2 Expliquez ce que produit le map sur CATEGORIES dans App : combien de SectionMenu sont créées, et que reçoit chacune dans sa prop plats ?
map passe par chaque élément de la liste CATEGORIES; 4 SectionMenu sont créé et ils reçoivent l'id de la catégorie qui correspond au menu

# Q3 Dans CartePlat , qu’est-ce qui décide de la classe de l’ article , et de l’affichage de chacun des deux badges ? Nommez la syntaxe utilisée dans chaque cas.
La classe de l'article est décidé par le fait si la carte est épuisé ou non (ternaire est utilisé); Les badges s'affichent si le plat est végétarien ou si le plat est épuisé sinon rien (ET logique est la syntaxe utilisée)

# Q4 À quoi sert la prop key , utilisée deux fois dans le projet ? Retirez-en une, rechargez la page, et recopiez ce qu’affiche la console. Remettez-la ensuite.
Key sert à savoir précisement quel élément est modifié, le terminal affiche
`react-dom_client.js?v=69eeed63:15794 Download the React DevTools for a better development experience: https://react.dev/link/react-devtools
react-dom_client.js?v=69eeed63:14200 Each child in a list should have a unique "key" prop.
Check the render method of 'main'. It was passed a child from App. See https://react.dev/link/warning-keys for more information.
(anonymous) @ react-dom_client.js?v=69eeed63:14200`


# Q5 Le food-truck ajoute un treizième plat, un dessert, dans menu.js . Quels autres fichiers faut-il modifier pour qu’il apparaisse au bon endroit, avec le bon titre de section ? Justifiez.
Il ne faudra rien modifier en plus car App.jx qui les affiche passe automatiquement par chaque élément du menu

# Q6 Chaque plat doit bientôt avoir une quantité que le client peut changer. Dans quel composant placeriez-vous cet état, et pourquoi ?
Je la placera dans CartePlat.jsx pour que chaque plat obtienne son compteur.

