import Ingredient from "./ingredient.component.js";

// Los ingrediente son pasados mediante el "props" como un array que es desestrucutrado por la sintaxis de ES6 de RJX.
const IngredientList = ({ list }) => (
    <ul className="ingredients">
        {
            list.map((ingredient, i) =>
                <Ingredient key={i} {...ingredient} />
            )
        }
    </ul>

);

export default IngredientList;



