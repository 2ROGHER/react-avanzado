
// Este es el patron de disenio de Flux que implemento Meta.
import CountDownDispatcher from "./dispatchers";
import CountDownStore from "./store";

const appDispatcher = new CountDownDispatcher(); // Creamos un dispatcher app
const actions = countDownActions(appDispatcher); // usamos este dispatcher para generar nuestro 'creador de aciones'
const store = new CountDownStore(10, appDispatcher); // Finalmente el 'dispatcher' es registrado en nuestro 'store' y este 'store' establece el contador = 10

const render = count => ReactDOM.render( //Este metodo es usado para renderizar la vista con un contador, esto tambien pasa las acciones compo 'props' a la vista(componente)
    <CountDown count={count} {...actions} />,
    document.getElementById("react-container")
);

// Alguno listeners que estan agregados  que son agregados al store.
store.on("TICK", () => render(store.count)); // emite un envento, puede se controlado con un button.

store.on("RESET", () => render(store.count));

render(store.count);