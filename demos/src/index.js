// const dish = React.createElement('h1', null, 'Hello, World!');

// ReactDOM.render(dish, document.getElementById('react-container'));

// var data = [
//     {
//         "name": "Baked Salmon",
//         "ingredients": [
//             { "name": "Salmon", "amount": 1, "measurement": "l lb" },
//             { "name": "Pine Nuts", "amount": 1, "measurement": "cup" },
//             { "name": "Butter Lettuce", "amount": 2, "measurement": "cups" },
//             { "name": "Yellow Squash", "amount": 1, "measurement": "med" },
//             { "name": "Olive Oil", "amount": 0.5, "measurement": "cup" },
//             { "name": "Garlic", "amount": 3, "measurement": "cloves" }
//         ],
//         "steps": [
//             "Preheat the oven to 350 degrees.",
//             "Spread the olive oil around a glass baking dish.",
//             "Add the salmon, garlic, and pine nuts to the dish.",
//             "Bake for 15 minutes.",
//             "Add the yellow squash and put back in the oven for 30 mins.",
//             "Remove from oven and let cool for 15 minutes. Add the lettuce and serve."
//         ]
//     },
//     {
//         "name": "Fish Tacos",
//         "ingredients": [
//             { "name": "Whitefish", "amount": 1, "measurement": "l lb" },
//             { "name": "Cheese", "amount": 1, "measurement": "cup" },
//             { "name": "Iceberg Lettuce", "amount": 2, "measurement": "cups" },
//             { "name": "Tomatoes", "amount": 2, "measurement": "large" },
//             { "name": "Tortillas", "amount": 3, "measurement": "med" }
//         ],
//         "steps": [
//             "Cook the fish on the grill until hot.",
//             "Place the fish on the 3 tortillas.",
//             "Top them with lettuce, tomatoes, and cheese."
//         ]
//     }
// ];


// // Nativamente este esta usando ES5 necesitamos configauracione avanzadas para poder usa ES6
// // con ES6 destructuring podemo decirle a Este componente que limite localmente esto campos por nombre para que podamos acceder a ellos direcatmente
// // sin tener que usar dot notation
// const Menu = ({ title , recipes }) => { // ESto nos permite demilitar el alcance de la variables para que esten encapsuldas solo en esta funcion
//     <article>
//         <header>
//             <h1>{title}</h1>
//         </header>

//         <div class="recipes">
//             {
//                 // Caundo se evalua, estos retornaran un array de <Recipes> componetes como hijos 
//                 // props.recipes.map((recipe, i) => {
//                 //     <Recipe key={i} name={recipe.name} ingredients={recipe.ingredients} steps={recipe.steps} />
//                 // })

//                 recipes.map((recipe, i) => {
//                     <Recipe key={i} {... recipe} />
//                 })
//             }
//         </div>
//     </article>
// };

// const Recipe = ({ name, ingredients, steps }) => 
//     <section id={name.toLowerCase().replace(/ /g, "-")}>
//         <h1>{name}</h1>
//         <ul className="ingredients">
//             {
//                 ingredients.map((ingredient, i) =>
//                     <li key={i}>{ingredient.name}</li> // Todo el uso de map en las javascript expressions devuelven un array de nodos hijos por cada item del array.
//                 )
//             }
//         </ul>

//         <section className="instructions">
//             <h2>Cooking Instrucctions</h2>
//             {
//                 steps.map((step, i) => 
//                     <p key={i}>{step}</p>
//                 )
//             }
//         </section>

//     </section>


// Se


// ******************** APLICANDO LA MODULARIZCION *********************
import React from 'react';
import { render } from "react-dom";
import Menu from './components/menu.component.js';
import data from './mook/data.js';
import { App } from './app.component.js';
// ReactDOM.render(
//     <Menu recipes={data} title="Delicius Recipes"/>,
//     document.getElementById("react-container")
// );

// Establecindo la ventana a la libreia de React le decimos que React sea expueta globalmente en el navegador.
window.React = React

// Este es el render() pero para el Menu de las Applicaciones de Receta
render(
    <Menu recipes={data} />,
    document.getElementById("react-container")
);


// Incorporando Redux con React 1.primera forma
import storeFactory  from './services/store-factory.service.js';
// Cada vez que el store cambia, el metodo 'render' es ejecutado actualizando pertinenmente y efecientemente la UI.
const store = storeFactory();
const render = () => 
    reactDom.render(
        <App store={store} />,
        document.getElementById("react-container")
    );

store.subscribe(render); // subscribomo un listener para escuchar cuando una accion es enviada 
render();
