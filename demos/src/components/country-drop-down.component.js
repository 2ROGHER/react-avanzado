import { render } from 'react-dom';

import DataComponent from './data-composed-hoc.component';

/**
 * Este es un componente que renderiza una <select> element

 * @param {data, selected} // recibe como props el nombre 
 * @returns 
 */
const CountryNames = ({ data, selected = "" }) =>
    <selected className="people-list" defaultValue={selected}>
        {data.map(({ name }, i) =>
            <option key={i} value={name}>{name}</option>
        )}
    </selected>

const CountryDropDown = DataComponent(
    CountryNames,
    "https://restcountries.eu/rest/v1/all"
);

render(
    <CountryDropDown selected="United States" />, // se le coloca un estado inicial 'United States' para que se setea por defecto el selected.
    document.getElementById("react-container")
);
