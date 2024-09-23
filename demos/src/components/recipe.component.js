import IngredientList from "./ingredient-list.component.js";
import Instrucctions from "./instructions.component.js";

const Recipe = ({ name, ingredients, steps }) => (

    <section id={name.toLowerCase().replace(/ /g, '-')}>
        <h1>{name} </h1>
        <IngredientList list={ingredients} />
        <Instrucctions title="Cooking Instructions" steps={steps} />
    </section>

);

export default Recipe;