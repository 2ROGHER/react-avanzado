// Store with color reducer
import { createStore, combineReducers } from 'redux'; // remember to install 'redux'
import { colorReducer, colorsReducer, sortReducer } from '../reducers';
import { removeColorAction } from '../actions';

// CREATE STORE WITH INITIAL data.
const initialState = {
    colors: [
        {
            id: "3315e1p5-3abl-0p523-30e4-8001l8yf3036",
            title: "Rad Red",
            color: "#FF0000",
            rating: 3,
            timestamp: "Sat Mar 12 2016 16:12:09 GMT-0800 (PST)"
        },
        {
            id: "3315e1p5-3abl-0p523-30e4-8001l8yf4457",
            title: "Crazy Green",
            color: "#00FF00",
            rating: 0,
            timestamp: "Fri Mar 11 2016 12:00:00 GMT-0800 (PST)"
        },
        {
            id: "3315e1p5-3abl-0p523-30e4-8001l8yf2412",
            title: "Big Blue",
            color: "#0000FF",
            rating: 5,
            timestamp: "Thu Mar 10 2016 01:11:12 GMT-0800 (PST)"
        }
    ],
    sort: "SORTED_BY_TITLE"
}
// combine reducers
// const store = createStore(
//     combineReducers(colorsReducer, sortReducer)
// );

// Create 'store' with initial state.
const store = createStore(
    combineReducers({ colorReducer, sortReducer }),
    initialState
);
// const store = createStore(colorReducer);
console.log(store.getState()); // { colors: [], sort: "SORTED_BY_DATE"}

// Enviar una accion con el metodo 'dipatch' para poder actualizar el estado de la aplicacion.
// metodo que nos permite enviar acciones mediante el dispatch

store.dispatch({ // this observable
    type: "ADD_COLOR",
    id: "2222e1p5-3abl-0p523-30e4-8001l8yf2222",
    title: "Party Pink",
    color: "#F142FF",
    timestamp: "Thu Mar 10 2016 01:11:12 GMT-0800 (PST)"
});

// handle the dipatch action
// este metodo devuelve una funcion que podemos usar para desubscribirnos despus.
store.subscribe(() =>
    // se imprimira el la pantalla la cantiadd de colores cada vez que se llame la funcion de 'dispatch' este envia un accion.
    console.log("color count: " + store.getState().colors.length)
);
const unsubscriberLogger = store.subscribe(() => console.log("next state: ", store.getState()));
unsubscriberLogger(); // Excute when ready to unsubscribe the listener.


store.dispatch({
    type: "ADD_COLOR",
    id: "2222e1p5-3abl-0p523-30e4-8001l8yf2222",
    title: "Party Pink",
    color: "#F142FF",
    timestamp: "Thu Mar 10 2016 01:11:12 GMT-0800 (PST)"
})
store.dispatch({
    type: "ADD_COLOR",
    id: "3315e1p5-3abl-0p523-30e4-8001l8yf2412",
    title: "Big Blue",
    color: "#0000FF",
    timestamp: "Thu Mar 10 2016 01:11:12 GMT-0800 (PST)"
})
store.dispatch({
    type: "RATE_COLOR",
    id: "2222e1p5-3abl-0p523-30e4-8001l8yf2222",
    rating: 5
})
store.dispatch({
    type: "REMOVE_COLOR",
    id: "3315e1p5-3abl-0p523-30e4-8001l8yf2412"
})
// Console Output
// color count: 1
// color count: 2
// color count: 2
// color count: 1

// Color rating before RATE_COLOR 0
store.dispatch({
    type: "RATE_COLOR",
    id: "2222e1p5-3abl-0p523-30e4-8001l8yf2222",
    rating: 5
});

// Persiste the state data en the (localStorage) of the browser.
const storeBrowser = createStore(
    combineReducers({ colorReducer, sortReducer}),
    (localStorage['redux-store']) ? // si hay datao sen el 'localStorage' cargasmo la data de alli, sino guardamos un objeto vacio.
        JSON.parse(localStorage['redux-store']) :
        {},  
);

store.subscribe(() => {
    localStorage['redux-store'] = JSON.stringify(storeBrowser.getState());
});

console.log('current color count', store.getState().colors.length)

console.log('current state', store.getState())

store.dispatch({
    type: "ADD_COLOR",
    id: uuid.v4(),
    title: "Party Pink",
    color: "#F142FF",
    timestamp: new Date().toString()
});

// Usando Actions Cretor para enviar acciones.
store.dispatch(removeColorAction("3315e1p5-3abl-0p523-30e4-8001l8yf2412")); // usamos "Acction creator" para enviar una action


// Redux tambien viene con un metodo para componer funciones en una sola funcione
import { compose } from 'redux';

const print = compose(
    list => console.log(list),
    titles => titles.join(","),
    map => map(c => c.title),
    colors => colors.map.bind(colors),
    state => state.colors
);

print(store.getState());

// Creando un Store de Store factory
import storeFactory from '../../services/store-factory.service';

const storeF = storeFactory(true);

store.dispatch(addColor("#FFFFFF", "Bright White"))
store.dispatch(addColor("#00FF00", "Lawn"))
store.dispatch(addColor("#0000FF", "Big Blue"))

export default store;

