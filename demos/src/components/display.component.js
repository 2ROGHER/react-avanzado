import { Children } from 'react';
import { render } from 'react-dom';

const Display = ({ ifTruthy = true, children }) =>
    (ifTruthy) ?
        Children.only(children) : // aqui esta la magia de la logica
        null;

const age = 22;

render(
    <Display ifTruthy={age >= 21}>
        <h1>You can enter</h1>
    </Display>,
    document.getElementById("react-container")
);

// Ejemplos con 'Children' que convierte los 'childs' en arrays
const findChild = (children, child) =>
    Children.toArray(children)
        .filter(c => c.type === child)[0] // mostramos elprimero


const WhenTruthy = ({ children }) =>
    Children.only(children);

const WhenFalsy = ({ children }) =>
    Children.only(children);

const DisplayChildren = ({ ifTruthy = true, children }) =>
    (ifTruthy) ?
        findChild(children, WhenTruthy) :
        findChild(children, WhenFalsy);

const ageChildren = 10;

render(
    <Display ifTruthy={ageChildren >= 21}>
        <WhenTruthy>
            <h1>You can Enter</h1>
        </WhenTruthy>

        <WhenFalsy>
            <h1>Beat it Kid</h1>
        </WhenFalsy>
    </Display>
)