import Recipe from "./recipe.component.js";

const Menu = ({ recipes }) => (
    <article>
        <header>
            <h1>Delicius Recipes</h1>

        </header>
        <div className="recipes">
            {
                recipes.map((recipe, i) => (
                    <Recipe key={i} {...recipe} />
                ))
            }
        </div>
    </article>
);

export default Menu;