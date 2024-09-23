# Core funcional programming paradigm

A parte de _imperative_ y _declarative_, el nucleo central del paradigma de programacion funcional es: _inmutabilidad_ y _pure_, _data transformation_, _high level functions_ y _recursion_.

## Inmutabilidad

Mutar es cambiar, asi que _inmutabilidad_ es no tener cambios.

Regla: Entonces un programa funcional los datos no cambios, son inmutables.

Este trabaja de manera que en vez de cambiar los datos _originales_ el programa contruye _copias_ de las estructuras de datos originales y los usa en vez
del original.

```javascript
let color_lawn = {
  title: "lawn",
  color: "#00ff00",
  rating: 0,
};

// correct use of a inmutable concept
var rateColor = function (color, rating) {
  return Object.assing({}, color, { rating });
};

console.log(rateColor(color_lawn, 5).rating);

// whit arrow sintaxis
const rateColor = (color, rating) => ({ ...color, rating });

// Other example
// Array.push() es un metodo que cambia los datos no es (inmutable).
let list = [{ title: "Rad Red" }, { title: "Lawn" }, { title: "Party Pink" }];
var addColor = function (title, colors) {
  colors.push({ title: title });
  return colors;
};

// Asi para mantener la inmutablidad de los datos debemos usar Array.concat() en vex de Array.push().
const addColor = (title, array) => array.concat({ title });
console.log(addColor("Gray Galactic", list).length); // 4
console.log(list.length); // 3 -> not mutable original array.

// Using spread operator
const addColor = (title, array) => [...list, { title }]; // spread operator copy the original array and add new object into array .
```

## Pure Functions

Una funcion pura es una funcion que retorna un valor que esta basado en la entrada de sus argumentos.

Las funciones puras toman al menos un _argument_ y siempre retornan un valor u otra _funcion_.

No causan un efecto _colateral_ o alteran los valores, no canmbian el estado de las varialbes o establecen valores globales.

Las funciones puras, tratan a sus argumentos como _datos inmutables_.

Las funciones puras, son generalmente **testeables**. Podemos controlar los argumentos de las funciones puras, por lo tanto poder estimar el valor del retorno de lafuncion.

Una funcion pura no cambia el estado de tu aplicacion o programa, esto hace mas facil manegar y escribir codigo mantenible y escalable.

Rules:

1. La funcion deberia tomas por lo menos un argumento
2. La funcion deberia retornar un valor o una funcion
3. La funcion deberia cambiar o mutar ninguna sus argumentos que se le pasan.

```javascript
const frederick = {
  name: "Frederick Douglass",
  canRead: false,
  canWrite: false,
};

const selfEducated = (person) => ({
  ...person,
  canRead: true,
  canWrite: true,
});

console.log(selfEducated(frederick)); // make a copy of the original data and add changes the data into copy.
// Esta funcion retorna un nuevo objeto sin mutra o cambiar los argumentos que fueron pasados a eta funcion
console.log(frederick); // Not muted original     data

// React use for craete UI componente by pure functions
const Header = (props) => <h1>{props.title}</h1>;
```

Note: In React the UI is based in **pure functions**.

## Data Transformations

Como podemos hacer cualquier cambio en la aplicacion si la **data** es inmutable ?

Esta parte consiste en producir copias de _datos_ usando funciones. Esto hace de nuestro codigo menos imperativo y por lo tanto menos complejo.

Core Js Functions: Para ello podemos usar funciones incorporadas en JS como lo son el **map()**, **filter()** y el **reduce()** para la transformacion de los datos de uno a otro tipo de datos.

Algunas de estas funcioens toman como argumentos _unicos_ llamados **predicados**. Este predicado es una **funcion** tambien pero que retorna siempre un "true" or "false".

El **predicado** invoca esta funcion para cada item en el array en el cual se esta ejecutando. Ese item es pasada como argumento en el predicado y el valor
del retorno es usado para decidir si el item es agregado al nuevo array.

El `map() `es tambien una funcion pura poderoza incoporado en JS:

1. A diferencia de **filter()** esta funcion pura toma como argumento otra **funcion**
2. Esta funcion es **invocada** una y solo una vez por cada item del array.
3. Ya sea lo que retorna la funcion, este es agreado al nuevo array.
4. Este **map()** funcion puede producir cualquier objecto, valores, arrays, otras funciones, etc.
5. Si lo que necesitas es tranformar un array en un **objeto** lo que debes usar es **map()** con Object.keys().

```javascript
const highSchool = schools.map((shool) => ({ name: school }));
```

El uso de `reduce()` es otra funcion en nuestro arsenal de funciones que nos permite transformar `arrays` en datos **primitivos** u otros objetos o simplemente en
simples valores incluyendo fuciones.

1. Cuando tengamos la necesidad de transformar un array de numeros en un unico valor entero.
2. ESte metodo toma 2 arguementos: una funcion callback y un valor original.

3. El **valor original** es 0, por defecto
4. La funcion es invocada por cada item una vez en el array al cual esta vinculado.
5. La funcion **reduce()** toma 2 argumentos; una funcion _callback()_ y el valor original.

```javascript
const ages = [12, 34, 9, 98, 89, 10];
// A la primera vez la funcion es invocada por cada item en el array. Por lo tannto 'age' es igual a 12 y este se convierte el 'max' valor durante la
// siguiente iteracion.
// En cada iteracion se compara el 'age' y el 'max' y el retorno de dicha funcion es el mayor de ellos 2.
const maxAge = ages.reduce((max, age) => {
  if (age < max) {
    return age; // el maximo valor es retornado siempre que cumpla la condicon
  } else {
    return max;
  }
}, 0); // En este caso el valorinicial es el valor maximo que con el que se inicializa

// ES6 version
const maxAge = age.reduce((max, age) => (age < max ? age : max), 0);
```

Nota:

Estos metodos de _transformacion de datos_ no modifican el objeto original del cual se hace las copias. Se mantine intacto,por lo tando no viola las reglas
de las funcones puras.

## High Order Functions

Las funciones de alto nivel son funciones que manipulan otras _funciones_.

Estas funciones pueden tomar otras funciones como argumentos o _devolver_ otras funciones o ambos a la vez.

1. La primera categoria de las funciones de alto nivel son aquellas funcioens que toman como argumento otras funciones: _map()_, _reduce()_, _filter()_
2. Las funcione de segunda categorai son funcione de alto nivel que retornan otras **funciones**. Por lo general este tipo de funciones nos permiten manejar `asynchronous` en JS.

```javascript
// Custom high order function
const invokeIf = (condition, fnTrue, fnFalse) => (condition ? fnTrue : fnFalse);

const showWelcome = () => console.log("Welcome to this pont");

const shoUnauthorized = () => console.log("You are not authorized");

invokeIf(true, showWelcome, shoUnauthorized);
invokeIf(false, showWelcome, shoUnauthorized);
```

## Recursion

La recursion es una tecnica que implica crear funciones que se llaman asi mismos.

```javascript
const countDown = (value, fn) => {
  fn(value); // this is used to show the values in the console
  return value > 0 ? countDown(value - 1, fn) : value;
};

countDown(10, (value) => console.log(value));

// Implement contador
const countDown = (value, fn, delay = 1000) = {
    fn(value);
    return (value > 0 ) ?
        setTimeout(() => countDown(value - 1, fn), delay) : value;
}>

const log = value => console.log(value);

countDown(10, log);
```

Las recursiones son tecnicas funcionales que trabajan bien con `asynchronous` procesos. Las funciones se pueden llamas asi mismas cuando estos esten **listas**. Concepto de `asynchronous`.

La recursion es ideal para la `busqueda de valores` en una estructura de datos.

# Composition

La programación funcional centra su logica en pequenios funciones puras que estan enfocadas en una tarea especifica.

Eventualmente tu necesitaras poner esas funciones mas pequenias juntas en algun momento, o quizad llamarlos en serie o _paralelo_ o quizas convinarlos para obtener
funciones mas largar hasta tener una aplicacion con ellas. Lo anterior se convierte en `Compositions`.

Hay muchos diferentes implementaciones y patrones para esto, pero el que mas familiarizdo debe ser el `chaining`. O generalmente el patron `Builder`.

El objetivo de la composition es generar funciones de alto nivel mediante la combinacion de funciones puras simples.

Generalmente podemos componer funciones mas largas usando la composition de funciones mas pequinas. Esto es mas escalable y es facil de mantener y de testear.

```javascript
const compose =
  (...fns) =>
  (arg) =>
    fns.reduce((composed, f) => f(composed), arg);
```

## Putting all together

```javascript
// imperative solution
// Aqui los comentarios nos ayudan a  entender como funciona el contador
setInterval(logClockTime, 1000);

funtion logClockTime() {
  // Get time string civilian time
  var time = getClockTime();

  // Clear the console and log the time
  console.clear();
  console.log(time);
}

function getClockTime() {
  // Get the current time
  var date = new Date();
  var tiem = "";

  // Serialize the clock time
  var time = {
      hours: date.getHours(),
      minutes: date.getMinutes(),
      seconds: date.getSeconds(),
      ampm: "AM",
  }

  // Convert to civilian time
  if(time.hours == 12) {
    time.ampm = "PM";
  } else if(time.hours > 12) {
    time.ampm = "PM";
    time.hours = 12
  }

  // Prepend a 0 on the minutes to make the double digits
  if(time.minutes < 10) {
    time.minutes = "0" + time.minutes;
  }

  // Prepend a 0 on the minutes to make the double digits
  if(time.minutes < 10) {
    time.minutes = "0" + time.minutes;
  }

  //Prepend a 0 on the seconds to make the double digits
  if(time.seconds < 10) {
    time.seconds = "0" + time.seconds;
  }

  // Format the clock time as a strig "hh:mm:ss tt"
  return time.hours + ":"
         + time.minutes + ":" + time.seconds + ":" + time.minutes + time.ampm
}


// Aproximacion funconal
/**
  Dividiremos la logica de la aplicacion en funciones mas pequenias.
  Cada funcon estara enfocada en resolver una sola tarea en especifica.
  Finalmente, compondremos todas esas funciones en otra funcion mas larga pero mantenible para poder crear la aplicacion.
*/

// Primero creamos algunas fucniones que nos dan valores y controlan la consola.

const oneSecond = () => 1000;
const getCurrentTime = () => new Date();
const clear = () => console.clear();
const log = message => console.log(message);

/**
  2. Ahora neceistaremos algunos funciones para tranformar la data pero haciendo copias no del origignal
    Dichas funciones pueden ser usada para "mutar" el Date objecto in un objeto que puede ser usado para la aplicacion.



*/

const serializeClockTime = date =>
  ({
    hours: date.getHours(),
    minutes: date.getMinutes(),
    seconds: date.getSeconds(),
  });

const civilianHours  = clockTime =>
  ({
    ...clockTime,
    // for the hours format
    hours: (clockTime.hours > 12) ?
      clockTime.hours  - 12 :
      clockTime.hours
  });

const appendAMPM = clockTime =>
  ({
     ..clockTime,
     ampm: (clockTime.hours >= 12) ? "PM" : "AM"
  });


// High order functions
const display = target => time => target(time);

// format
const formatClock = format =>
    time =>
      format.replace("hh", time.hours)
            .replace("mm", time.minutes)
            .replace("ss", time.seconds)
            .replace("tt", time.ampm);


const prependZero = key => clockTime =>
    ({
      ...clockTime,
      [key]: (clockTime[key] < 10) ?
        "0" + clockTime[key] :
        clockTime[key]
    });

// Ahora que tenemos todas las funcione pequenias centradas en tareas especificas, es hora de "componer" todas esas funciones para crear
// nuestra aplicacin.

const convertToCivilianTime = clockTime =>
  compose(
    appendAMPM,
    civilianHours
  )(clockTime);

const doubleDigits = civilianTime =>
  compose(
    prependZero("hours"),
    prependZero("minutes"),
    prependZero("seconds")
  )(civilianTime)

const startTicking = () =>
setInterval(
  compose(
    clear,
    getCurrentTime,
    serializeClockTime,
    doubleDigits,
    formatClock("hh:mm:ss tt"),
    display(log)
  ),
  oneSecond()
);

startTicking(); // entry point


// Implementation of compose funcition
/**
  Aqui vemos que la salida de la ejecucion de la funcion 'g' es la entrada para la ejecucion de la funcion 'f'
 */

const compose = (f, g) => (x) => f(g(x));

// Other aproximation
const compose = (...fns) =>
  (arg) =>
    fns.reduce((composed, fn) => fn(arg), arg);

// Ejemplos de IIFE
const add = x => y => x + y;

add(2)(3); // 5


```

# Pure React

Para entender como **React** se ejecuta en el navegador estaremos trabajando con React Pure.

React Pure es originado cuando se transpila _JSX_ (Javascript as XML) a React code.

Entender como funciona realmente react en su bajo nivel, nos dara un mayor entendimiento sobre como esta echo y a la hora del debug, nos dara un mayor alcance.

### Page Setup

Para entender como React corre en el navegador necesitamos dos libreias imporantes: `React` y `ReactDOM`

1. `React` es una **libreria** para crear vistas o UI components.

2. `ReactDOM` es una **libreria** que es usado para actualizar el _render_ de la UI en el navegador.
   Esta libreria neceista un HTML elemento que usara para renderizar el UI.

Ambas librerias estan disponibles como scripts en el CDN de Facebook.

### The virtual DOM

HTML es siplemente un conjunto de instrucciones que el navegador sigue para contruir el DOM.

Cuando el navegador carga el documento HTML y la interfaz del usuario, los elementos HTML (instrucciones) contruyen el **documento HTML** y este se convierte en el DOM de los elementos HTML.

#### DOM API

Es una interfaz con una coleccion de objetos de Js que puede usar para interactuar con el navegador para modificar el DOM.
i.e:

```javascript
document.getElementById("id");
```

Gestionnado los cambios del DOM cons JavaScript correctamente y efecientemente puede ser dificil y consumir mucho tiempo, asi que para contruir aplicaciones
necesitariamos conocimientos avanzados de JS para gestionar el DOM y poder trabajar con la API cada vez que necesitamos ella.

Entonces la solucion es usar React

`React` es una libreria que nos permite _gestionar_ del DOM y por end nos permite actualizar el DOM por nosotros.

Esto nos permite abstraer toda la complejidad de trabajar con la API DOM a la hora de crear aplicación de alto rendimiento

React no trabaja directamente con el DOM, sino que utiliza un **DOM Virtual** para hacer los cambios.

El **DOM virtual** esta conformado por elementos propios de React, pero que conceptualmente son elementos HTML, pero en realidad son _elementos_ de JavaScript

Es mucho mas eficiente y rapido trabajar con objetos de JavaScript que con la API DOM

Hacemos cambios en el objeto de javascript, y por ende en el DOM virtual, y React procesa esos cambios para nosotros usando la API DOM de forma eficiente y rapida.

El DOM virtual esta construido de elementos de React, los cuales son parecidos a los elementos de HTML, pero que en verdad son `objetos de JavaScript`.

## React Elements

Como el navegador DOM esta construido de elementos DOM. ReactDOM esta construido de elementos de React

## React Element

Un elemento React es una description de como deberia verse el elemento DOM. En otras palabras, los elementos de React son las **instrucciones** para describir como
deben ser creados el **browser DOM**.

"Un elemento React es una seria de instrucciones de como el elemento DOM deberia ser creado en el browser".

```javascript
// h1: Define elemento, que se desea crear-> elemento de HTML
// el segundo argumento representa las 'propieades'  del elemento <h1>, en este caso no tiene ninguna propiedad.
// El tecer elemento representa los elemenos del hijo, que seran insertados entre las etiquetas de apertura y cierre de <h1>
React.createElement('h1', null, 'Hello, World!' )

// React convierte este element en un DOM  element
<h1>Hello, World!</h1>

```

Durante la renderizacin, React convertira este elemento "React" que es un objeto de Javascript a un **DOM Element**

Un elemento de React es basicamente un Objeto de Javascript que le dice como deberia construir el _elemento DOM_.

#### Partes importantes

```javascript
// Lo que devuelve la funcion React.createElement()
{
 $$typeof: Symbol(React.element),
 "type": "h1",
 "key": null,
 "ref": null,
 "props": {"children": "Baked Salmon"},
 "_owner": null,
 "_store": {}
}
```

1. `Type`: Representa el elemento HTML o SVG, que se va a crear
2. `Props`: Representa la _data_ y los elementos _hijos_ necesarios para contruir el DOM element.

- `children`: Esta propiedad es para mostart otros elementos `anidados` como texto.

## React DOM

La libreria ReactDOM contine las herramientas necesarias para renderizar `React elements` en el navegador.

Aqui, encontraremos los metodos, `render()`, asi como el los metodos `renderToString()` y el `renderToStaticMarkup()` que son usados en el servidor.

Esta libreria contienen todoas las herramientas necesarias para generar HTML _desde_ el `DOM Virtual`

```javascript
// POdemos renderizar un elemnto react, incluido sus hijos, en el DOM con el metodo render.
var dish = React.createElemnt("h1", null, "Hello world!");

ReactDOM.render(dish, document.getElementById("react-container")); // Esto reneriza un elemento de REact en el DOM del browser.
```

## Children

`ReactDOM` Te permite renderizar un solo elemento en el _DOM_ y solo uno. Asi que todos los otros elementos de React son agrgados o _compuestos_ en un solo elemento
usando `anidamiento` de elementos.

`La libreria de React` renderiza los elementos hijos usando `props.children`. Se puede renderizar otros elementos de React creando un _Arbol_ de elementos.

Esto es el motivo por el que se us el concepto de "Component Tree" ,dado que un componente tine un **root** y los demascomponentes se ramifican creaciendo la aplicacion.

```javascript
React.createElement(
  "section",
  { id: "baked-salmon" },
  React.createElement("h1", null, "Baked Salmon"),
  React.createElement(
    "ul",
    { className: "ingredients" },
    React.createElement("li", null, "1 lb Salmon"),
    React.createElement("li", null, "1 cup Pine Nuts"),
    React.createElement("li", null, "2 cups Butter Lettuce"),
    React.createElement("li", null, "1 Yellow Squash"),
    React.createElement("li", null, "1/2 cup Olive Oil"),
    React.createElement("li", null, "3 cloves of Garlic")
  ),
  React.createElement(
    "section",
    { className: "instructions" },
    React.createElement("h2", null, "Cooking Instructions"),
    React.createElement("p", null, "Preheat the oven to 350 degrees."),
    React.createElement(
      "p",
      null,
      "Spread the olive oil around a glass baking dish."
    ),
    React.createElement("p", null, "Add the salmon, garlic, and pine..."),
    React.createElement("p", null, "Bake for 15 minutes."),
    React.createElement("p", null, "Add the yellow squash and put..."),
    React.createElement("p", null, "Remove from oven and let cool for 15 ....")
  )
);
```

El `React Puro` que se muestra en el codigo es el que realmente se ejecuta en el navegador.

El `DOM virtual` es un arbol de `Elemtos de React` que provienen todos de un elemento **root**

Los `Elementos de React` son un conjunto de instruciones que usara la `libreria de React` para construir un UI en el navegador.

## Construyendo elementos con Data

La mayor ventaja de usar React es su habilidad de separar los _datos_ de los elementos de _UI_.

Como los elementos de React son simplemente objeto de JS, podemos agregar la logica para poder realizar tareas eficientes y rapidas dentro de ellas.

```javascript
var items = [
  "1 lb Salmon",
  "1 cup Pine Nuts",
  "2 cups Butter Lettuce",
  "1 Yellow Squash",
  "1/2 cup Olive Oil",
  "3 cloves of Garlic",
];

React.createElement(
  "ul",
  { className: "ingredients" },
  items.map((ingredient, i) =>
    React.createElement("li", { key: i }, ingredient)
  )
);
```

## React Components

Todas las UI estan contruidas de _partes_.

En React cada una de esas partes lo describimos como `componentes`.

`Componentes`: Nos permiten _reusar_ la misma estructura de DOM en diferentes partes de nuestra applicaion, en nuestro caso _recipes_, o diferentes conjuntos de datos.

La idea esta en partir toda la interfaz de usuario en partes de _elementos_ que se puedan `reutilizar`. Esa es la idea de la componentizacion.

#### Formas de crear componentes en React

1. React.createClass

Esta forma de crear componentes se introdujo durante el primer lanzamiento de React en el 2013, el cual es la utilizacion del metodo para `createClass()`.

En el futuro puede que este metodo quede deprecado.

Este metodo, retorna un elemento de React, el cual se va a renderizar en el DOM virtual.

Los componentes son `Objetos de javascript`, que pueden ser usados para encapsular codigo parecido a `clases`.

```javascript
var items = [
  "1 lb Salmon",
  "1 cup Pine Nuts",
  "2 cups Butter Lettuce",
  "1 Yellow Squash",
  "1/2 cup Olive Oil",
  "3 cloves of Garlic",
];

const IngredientList = React.createClass({
  displayName: 'IngredientList',
  render(): {
    return React.createElement("ul", { "className": "ingredients", {
      this.props.items.map((item, index) => {
         return React.createElement("li", {key: index}, item);
      });
    }})
  }
});


ReactDOM.render(React.createElement(IngredientList, { items }, null), document.getElementById("react-container"))

// Podemos crear una componente que cree una solo item de la lista.

const IngredientList = React.createClass(
  {
    displayName: "IngredientList",
    renderItemList(ingredient, i) {
      return React.createElement("li", { key: i }, ingredient);
    },
    render() {
      return React.createElement("ul", { className: "ingredients" },
        this.props.items.map(this.renderItemList);
    }
  }
);
```

2. React.Component
   Esta es una clase abstracta, que nos permite contruir `comoponentes de react nuevos`.

Podemos crear nuevos componentes mediante la nueva sintaxis de ES, el cual se puede extender de la clase abstracta para poder crear `componentes` personalizados.

```javascript
class IngredientList extends React.Component {
  renderListItem(ingredient, i) {
    return React.createElement("li", { key: i }, ingredient);
  }

  render() {
    return React.createElement("ul", { className: "ingredients" },
      this.props.items.map(this.renderListItem
    );
  }
}

```
## Stateless Funtional Components
Los componentes sin `estado` son componentes funcionales, no son `objetos`, por lo tanto ellos no tienen alzance del __this__.

Estos componentes son __simples__ y son funciones `puras`. Lo ideal es usar estos componentes que careces de __estado__ cuanto sea posible en nuestro proyectos.

Estas funciones toman `propiedades` y retornan `DOM element`. Deberais esforzarte en que cada componente sin estado sea una `funcion pura`.

Reglas: 
1. Los componentes funcionales sin estaodo, deberian tomas `props` (propiedes)
2. Los componentes funcionales sin estado, deberian retornar un `DOM element`.

Permite mejorar el rendimiento usando este tipo de definicon o creacion de componentes.

```javascript

// Todos los datos son pasados mediante argumentos en las props.
const IngredientList = props => 
  React.createElement("ul", { className: "ingredients" }, 
    props.items.map((ingredient, i) =>
      React.createElement("li", { key: i }, ingredient); // esta funcion retorna una <li> por cada item en el array
    );
  );

  // Otra forma es mediante el desestructuring  de ES6

const IngredientList = ({ items }) => 
  React.createElement("ul", { className: "ingredients" }, 
    items.map((ingredient, i) =>
      React.createElement("li", { key: i }, ingredient); // esta funcion retorna una <li> por cada item en el array
    );
  );


```

La importancia del Uso de `const` con componentes funcionales si estado. Este es una practica recomendable, pero no es una regla. Definir con __const__ una funcion nos evita __redefinir__ esta funcion mas adelante, lo toma como una constante.


## DOM Rendering
Al pasar los __datos__ a los componentes mediante `props`, nosotros podemos separar los datos de nuestra aplicacion de la __logica__ que es usada para crear el __UI__.

Esto nos permite tener un conjunto de datos __aislado__ con lo que es mas facil trabajar que manipular el DOM directamente. Cuando se `cambia` cualquier valor de este conjunto de datos aislados, podemos `cambiar` el `estado de nuestro aplicacion`.

En vez de esta limpiando y contruyendo todo el DOM una y otra vez, el `React.render()` sale del DOM actual y solo aplica cambios minimos requeridos para poder mutar
o cambiar el DOM entero.

Los datos que son proveidos a un componente puede ser utiles para contruir una `UI`. El el combustible para hacer posible la construccion de una UI. Podemos interactuar con los datos de tal manera que `se pueda cambiar el estado de la aplicacion` localmente.

### ?Como podemos hacer para actualizar el DOM y poder reflejar los cambios hechos en la data, y por lo tanto en el UI ? 
1. Una primerea solucion es "borrar" todo el DOM entero y reconstruir nuevamente todo el DOM.
    - Tener que borrar y crear nuevamente los elemento en el DOM es una operacion sumamente costosa en el DOM API. Por lo tanto, esto no es una buena solucion.

2. Actualizar los elementos del DOM que ya estan ubicados es mucho mejor que insertar y borrar nuevo elementos en el DOM.
    - Presisamente, `ReactDOM.render()` hace esto. Este hace los cambios, saliendo del elemento DOM ya ubicado y simplemente actualizando el elemento DOM que necesita ser actualizado.

![alt text](image.png)

Este es conocido como `renderizcion inteligente el DOM`, esta forma esa necesaria para que React funcione en un tiempo razonable, dado que los estados de nuestra aplicacion suelen cambiar muchisimo. 


## Factories
Hasta ahora la unica forma de crear elementos de React ha sido con React.createElement() function

Sin embargo, se puede crear elementos usando `factorias`. Este es un objeto especial que nos permite abtraer los detalles de la `instanciacion de objetos`.

En React nosotros usamos `factorias` para crear `instacias` de elementos de React.

React tiene incorporado factorias que nos permiten creare elementos DOM para HTML y SVG DOM, mediante el uso de React.createFactory()

```javascript
// 1. primer parametro para los propieades
// 2. para los hijos
React.DOM.h1(null, "Hello World!") // este es el uso de una fctoria.

// other way to create React elements DOM.
React.DOM.ul({"className": "ingredients"},
 React.DOM.li(null, "1 lb Salmon"),
 React.DOM.li(null, "1 cup Pine Nuts"),
 React.DOM.li(null, "2 cups Butter Lettuce"),
 React.DOM.li(null, "1 Yellow Squash"),
 React.DOM.li(null, "1/2 cup Olive Oil"),
 React.DOM.li(null, "3 cloves of Garlic")
)


// otra forma

var items = [
 "1 lb Salmon",
 "1 cup Pine Nuts",
 "2 cups Butter Lettuce",
 "1 Yellow Squash",
 "1/2 cup Olive Oil",
 "3 cloves of Garlic"
]


var list = React.DOM.ul(
 { className: "ingredients" },
 items.map((ingredient, key) =>
 React.DOM.li({key}, ingredient)
 )
)
ReactDOM.render(
 list,
 document.getElementById('react-container')
)


```
## Resumen
El `virtual DOM` es un conjunto de instrucciones que React sigue cuando creamos y actualizamos la interfaz del usuario `IU`. Esas instrucciones estan contruidos de 
objetos de JavaScript llamados `React Elementos`.


# React con JSX
Hasta ahora hemos aprendido crear elementos de dos formas diferentes: `React.createElement()` y usando `factorias`.

Ahora, otra manera de poder escribir la funcionalidad de crear elementos en React es mediante el uso de `JSX` sintaxis.

Esta es una __extension__ de JavaScript que nos permite definir `elementos de React` usando la sintaxis similar a la de HTML.

## React Elements as JSX (Elementos de React como JSX)
Esta sintaxis nos permite proveer a los elementos de React una sintaxis de crear `arboles de DOM con atributos complejos` de forma concisa y limpia parecida a HTML y XML.

En JSX, un tipo de elemento se representa con un tag "<>", las `propiedades` del tag representar los `atributos` del elemento.

Ahora, los hijos de los elementos pueden ser agregados entre las etiquetas de apertura y cierre del elemento.

Tambien podemos agreagar (anidar) otros elementos JSX como hijos del elemento padre.

Para pasar datos como props atraves de atributos en JXS, usamos la llamada `Javascript expression`, debemos usar eso cuando pasamos valores de JavaScript a componentes como `props`. 

Nota: Las propiedades de los componentes tomaran dos valores ya sea, `strings` o una `JavaScript expression`. Esta ultimas , pueden incluir lo que sea, arrays, fuciones, objetos, etc.

## Tips to work with JSX
### Nested Components
JSX te permite agregar otros componentes como hijos de otros componentes. Es decir dentro de un componente, podemos `renderizar` otros componentes.

### className
Dado que "class" es una palabra reservada en JS, usamos `className` en su lugar para define el atributo de clase.

```html
<h1 className="fancy">Hello World</h1>
 ```

### Javascript Expressions
Las `Javascript Expressions` estan envueltas en `curly braces {}` y indica donde las variables seran evaluadas y el resultado de dicha operacion (evaluacion) sera el valor de retorno de dicha expresion.

Nota: Los valores `distintos` de `cademas` tambien deberia aparecer como expresiones de javascript.
![alt text](image-1.png)

### Evaluacion
Todo codigo Js que se agregue en una `javascript expression` o entre curly braces sera evaluado. Esto quiere decir que se pueden realizar operaciones de concatenacion o adicon, incluso de pueden invocar funciones que se encuenran dentro de la expression de javascript.

![alt text](image-2.png)


![alt text](image-3.png)


### Mapping array to JSX
JSX es simplemente JavaScript, asi que tu puedes incorporar JXS directamente dentro de las funcionalidad de JavaScript. Por ejmplo, tu puedes `mapear` un array y convertilos en elementos de JSX.

OJO: Pero todo lo que es `JSX` no puede ser  _interpretado_ por el navegador, por ende no puede ser ejecutado en el navegador. Por ello, todo JSX deberia ser convertido en llamadas de `createElement` o `factorias`.

Afortunadamentehay un gran herramienta llamada `babel` que nos permite hacer dicha conversion.

## Babel
JavaScript es un lenguaje de programacion `interpretado`: el navegador interpreta el codigo como `text`, asi que no hay necesidad de compilar javascript.

Sin embargo, niguno de los nevagadores modernos soporta la mas recientes sintaxis de ES6 o ES7, muchos menos los  navegadores no soportan las `sintaxis de JSX`.

Por lo tanto necesitamos alguna herramienta para poder convertir nuestro codigo fuente de javascript para poder usarlo junto con JXS, para que de esa manera el navegador pueda `interpretarlo`

Este proceso es llamdo `transpilacion` para lo cual nos ayudara `Babel`.

Esta es una herramienta que nos permite `transpilar`, no solo ES6 a ES5, sino tambien codigo de JSX a `React puro`.

Esta herramienta debe ser usada en `produccion`-> recomendble.

#### Trabajar con Babel
La forma mas sencilla de poder trabajar con Babel es incluir un `link` al transpilador central llamado `babel-core` directamente en tu HTML.

Babel `tranpilara` tu codigo fuente al lado del cliente antes de ejecutarlo en el navegador.

Babel no solo `transpila` codigo JSX a React puro, al momento de ejecutar nuestra aplicacion, Babel convertira las caracteristicas mas recientes del lenguaje de JavaScript como ES6 a ES5 el cual es `interpretado` por la mayoria de los navegadores.


El DOM virtual se construye en función de los datos de estado de la aplicación que se pasan al componente `Menú` como `propiedad`. Si cambiamos la matriz de recetas y volvemos a renderizar nuestro componente Menú, React `cambiará este DOM de la manera más eficiente posible`.




# Intro to Webpack (modular building)
Webpack es una herramienta preferidad por grandes emperas que nos permite empaquetar `bunbling` modulos de `CommonJS`.

Webpack es considerado como un `module bundler` o empaquetador de modulos.

Un `module bundler` toma todos nuestros archivos abosolutamente todos(JS, LESS, SCSS, CSS, JSX, ES6, etc) y los convierte en un `unico` archivo llamando particularmente como `bundler`.

Las principales benificios de `modular bundling` es la `modularidad` y `rendemiento de la red`.

`Modularidad`: Nos permite dividir el codigo en partes o `modulos`, con los que es mas facil poder trabajar.

`Rendimiento de red`: Es benificioso dado que solo es necesario cargar un solo archivo para poder construir la aplicacion  o una sola `dependencia` en el navegador: el `bundle`. Cuando se ejecuta una aplicacion, por cada `<script>` que exista en el archivo se hace un HTTP request. Pero cuando se hace un `module bundle` todos esas dependencies se empaquetan en un solo archivo, por lo tando solo se hace un solo HTTP request, alli esta lo bueno.

Webpack aparte de transpilar, puede realizar o manejar las siguientes acciones: 
1. Code Splitting. Estos son generalente llamados `rollups` o  `layers`. Estos nos permiten partir el codigo en trozos pequenios y cagarlos cuando se les necesite.

2. Minificacion:  Este proceso permite, remover epacios blancos, espaciados, saltos de linea, nombres largos, y condigo innecesario para poder reducir el tamanio de archivo a su minima expresion.

3. Caracteristicas flojas: Esto nos permite enviar uno o mas, pero no todos, entornos cuando probamos las caracteristicas.

4. Hot Module Replacement (HMR): Esto nos permite "ver" o estar _pendiente_ __(Wathc)__, de nuevos cambios en el codigo fuente. Para de esta manera poder cambiar o actualizar solo los `modulos` que requieran ser actualizados inmediatamente.

## Webpack Loaders
Un `loader` es una funcion que maneja las transformaciones por las que queremos que nuestro codigo fuente pase o atraviese durante el proceso de `compilacion`.

Si nuestra apliacion usa ya sea ES6, ES7, JSX, TS u otro tipo de lenguaje que no es soportado nativamente por el navegador, lo que necesitamos es `espeficar` los _loaders_ necesarios  en el `webpack.config.js` archivo para poder `convertir el codigo en sintaxis` que pueda ser entendido por le navegador.

Como Webpack tiene un sin fin de loaders, el uso mas comun que se le pueda dar es la _transpilacion_ de un lenguaje a otro. Para ello se debe especificar los _archivos_ que queremos que Babel maneje para la conversion en el `webpack.config.js` y el resto se encarga webpack. `(babel-loader)` -> para transpilar lenguajes a otros lenguajes

Otra categoria popular de `loaders` es para los estilos que funcionan de la misma forma que para los lenguajes. Se usa `(css-loader)` para la transpilar pre-procesadores de estilos a `css` nativo. El `css-loader` tambien puede ser usado para incluir `modulos CSS` en tu `bundle`. Todo el CSS es empaquetado `bundled` con un Javascript y automaticamente es agregado al `bundled` cuando el cunado el `bundled` de javascript es incluido.

Al usar `webpack` lo que hacemos es contruir archivos `estaticos` o clientes de forma estatica, esto nos permite trabajar con aplicaciones web a gran escala.

Con esto podemos crear `procesos de construciones estaticas` o `static build process`.
## Recipes App with Webpack Build
Se usara el `webpack module bundler`

Este `webpack module bundler` nos permete empaquetar todo el modulo y las dependecias de nuestro applicacion en un solo archivo unviversal de `javascript`.




### Installing Webpack dependencies
1. Todos lo que necesitamos es instalar algunas dependencias mediante `npm`

```bash
$ npm install -g wepack 

```
2. Ahora necesitamo instalar `Babel` con para poder `transpilar` nuestro codigo de JSX a un lenguaje que sea entido por todos los navegadores. Para ello, tenemos que instalar algunas `loader` para poder realizar esta tarea.

```bash 
$ npm  install babel-core # install babel

# Install loaders 
$ npm install babel-loader babel-preset-env babel-preset-react babel-preset-stage-0 --save-dev # deprecated ya no se usa 
# En su lugar instalar 
$ npm install --save-dev @babel/preset-env @babel/preset-react #esto maneja la conversion de ES6 y JSX a sintaxis que pueda ser interpretado por la mayoria de los navegadores.
```
3. Necesitamos las dependeencias para poder trabajar con las librerias de `React` y `ReactDOM`. Anteriormente estabamos usando mediante el CDN. Ahora lo usaremos mediante las instalacion de las dependencias.
```bash
$ npm install react react-dom --save 
```
Esto todo lo necesario para la  configuracion de la `generacion` de un `static build process`.

### Webpack Configuration
Para decirle a `wepack` las acciones que debe realizar, primero debes crer un objeto literal en la raiz del folder de nuestro projecto en `webpack.config.js`.

Este es solo un modulo que se representa con un `objeto literal` de javascript que describe las acciones que debe realizar.



### Bundling CSS
Para poder incluir los estilos CSS al mismo archivo de `bundle.js` primero se necesita realizar algunas instalaiones de los estilos para Babel.
```bash 
$ npm install --save-dev style-loader css-loader postcss-loader 
```
Al usar la sentencia de `import` para incluir los estilos en los componentes de React, esto automaticamente le dice  Webpack que estos archivos deben ser inclidos en el `bundle`.

# Props, State  and Tree Components
Validacion de `props` en react con `Stateless Functional Components`.

### Refs
Los `refs` son referencias, son una caracteristica de ReactJS  que nos permiten interacturar con sus componentes Hijos.

El uso mas comun de estos `refs` esta en colecionar o juntas las entradas de los `usarios` en el __Form Control__.

Use of the `refs` in a simple example component:
```jsx

import { Component } from 'react'

class AddColorForm extends Component {
  constructor(props) {
    super(props);
    this.submit = this.submit.bind(this).

  }
  render() {
    return (
      // Here the component is rendered
      // El e => e.preventDefault() function evita que se hagan que el formulario realize un GET request al reservidor una vez que es enviado.
      <form onSubmit={e => e.preventDefault()}> <!-- Aqui  el 'handler' que controla para realizar acciones al enviar el formulario es ignorado por el momento-->
        <input type="text"  ref="_title" placeholder="color title..." required/>
        <input type="color" ref="_color" required/>
        <button>add</button>
      </form>
    )
  }

  submit(e) {
    const { _title, _color } = this.refs; // Nota este es en componentes con clases.
    e.preventDefault();
    // alert(`New Color: ${_title.value} ${_color.value}`);
    // Primeo se pasa un funcion callback como props al componente y este retorna los valores que existe en este componente al su padre mediante la ejecucion de
    // de esta funcion pasando como argumentos dichos datos.
    this.props.onNewColorAddedLog(_title, _color); // Ejecuta la funcion que ha sido pasado como props al componente.
    _title. value = ""; // re-store the input fields
    _color.value = "#000";
    _title.focus(); // invoke the 'focus' evento to focu on the input field.
  }


}


```
### Inverse Data Flow
Esta es una form de `almacenar` datos locales en un componente desde algun componente de `formulario`. Este proceso se le conoce como `Inverse Data Flow`.

Eso es similar a describir como `two-way data binding` (vinculacion de datos bidirectional)

Se conoce como 'inverse data flow' por que enviamos un callback a un componente como `props`, ese componente puede usar la funcion para retornar los datos como argumentos. 

Se llama asi porque enviamos una funcion `callback` como `props` y el componente envia los _datos_ de vuelta como argumentos de una funcion.

```javascript 
const color = (title, color) => {
  console.log(`New color: ${color} | ${title}`);
}

<AddColorForm  onNewColorAddedLog={color}/> // pasamos la funcion como un evento. (este es el famoso inverse data flow)  o (two-way data binding)

```

#### Ref in Staless Funcional Components
```jsx
const AddColorForm = ({ onNewColorAddedLog=f=>f}) => {
  let _title, _color; // Normalmente podemos usar 'useState' pero como este es un 'stateless functional component' no podemos hacer esto aun.
  const submit = e => {
    e.preventDefault();
    onnewcolorAddedLog(_title.value, _color.value);
    _title.value = "";
    _color.value = "";
    _title.focus(); // this is important
  }

  return (
    <form onSubmit={sumbit}>
      <input ref={input => _title = input} type="text" placeholder="color title..." required />
      <input ref={input => _color = input} type="color" required />
      <button>add</button>
    </form>
  )
}



```


Hasta este pundo nosotros solo hemos usado `props` para poder manejar la data in los componentes de React.

Recordar que las `props` son inmutables, esto quiere decir que una vez que los componentes han sido renderizados, los `props` no pueden `cambiar` -> Nota importante.

# React State Managment
Para que nuestra UI cambie, necesitamos otro nuevo mecanismo que pueda re-renderizar el arbol de componentes con la `nuevas props`. En dicho sentido, `React state` es un buena alternativa para gestionar los datos que cambiaran con el componente.

Cuando el `estado` de la aplicacion cambia, el UI de es `re-renderizado` y se refleja esos cambios.

Los `states` en React pueden ser expresados con un objeto literal de Javascript. Cuando el `estado` del componente cambia, el componente renderiza un `nuevo` UI que refleja esos  cambios de estado en la aplicacion.

Los `states` representan la `data` que nosotros podriamos desear `cambiar`  dentro de un componente.

Los `componentes sin estado estan destinados` a se hijos de otros componentes con `estados` mas complejos. Es una buena practica mantener sin estado a la mayor cantida de componentes posibles.

### componentWillMount() in React.createClass y ES6 class
Este es un metodo que controla el ciclo de vida de un componente. Este puede ser usado para ayudarnos a `inicializar` el `estado` basado los valores de las propieades en los componentes.

Se usa  para poder inicializar los `estados` de los componenetes con ciertos valores antes de que estos sean `montados` al DOM.

## State Within the Component Tree
La emocion de usar compnentes de react no es en buscar las `variables de estado` en toda la aplicacion. La alegria proviene de limitar el numero de componentes de React que usen `estados` como sea posible.

Los `estado de los datos` pueden ser pasados atraves del arbol de los componentes de arriba hacia abajo mediante los `props` y estos datos pueden ser pasados desde abajo hacia arriba de los componentes hijos hasta la raiz del componente mediante `two-way function binding`.

# Ciclos de vida de un Componente
Los ciclos de vida de un componente consiste en una serie de `metodos` que son invocados en `serie` cuando un componente es `montado`, `actualizado` o `elimindo`. 

## Mounting life-cycle methods
Consite en un conjutno de metodos que se invocan, o se llaman cuando el componente es `montado` o `desmontado`. En otras palabras, estos metodos nos permiten inicliazar o `establecer` configuraciones iniciales para `estados`, llamadas a APIs, comenzar o finalizar temporizadores, manipular el DOM, inicializar liberias de `terceros` y mucho mas.


## Updating life-cycle methods
Para actualizar el `ciclo de vida` de un componente, consta de una serie de metodos que son `invocados` cuando el `estado` de un componente cambia o cuando dicho componente recibe nuevas propieades de su componente padre.

Estos pueden ser usados para incorporar codigo javascript antes de que el componente actualiza o `interactuar` con el DOM `despues` de su actualización.


# Notes

React es un framework que usa la programcion funcional-declarativa.

1. `Escalabilidad`: Es un termino que define la habilidad que tiene un componente de software para poder ser usado en varios escenario y en gran cantidad
   y de manera tal que el resultado que se espera que devuelva siempre es el mismo sin importar donde se emplee.

2. A la hora de instalar una dependencia de forma global en el proyecto, nosotros podemos usar esto en cualquier lugar. POdemos usar comandos y otras herramientas en cualquier __escope__ de nuestro proyecto.

3. Se puede reducier el tamanio del un archivo, elimando espacios en blanco, `reduciendo` el tamanio de los nombres de las variables, o cualquier otro codigo que el interprete pueda leer y gastar mas tiempo de lo devido en el proceso. Esto es llamado `minificaion`.

Podemos usar la clase `TerserPlugin` para poder realizar minificaciones.

```bash 
$ npm install --save-dev terser-webpack-plugin
```

4. Bundle: Empaquetar aplicaciones