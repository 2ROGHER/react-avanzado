import { render } from 'react-dom';

const PeopleList = ({ data }) =>
    <ol className="people-list">
        {data.results.map((person, i) => {
            const { first, last } = person.name
            return <li key={i}>{first} {last}</li>
        })}
    </ol>

// Este es un buen ejemplo de uso de HOCs
// Este HOCs es realmente una funcion
const RandomUsers = DataComponent(
    PeopleList,
    "https://randomuser.me/api/"
);

render(
    <RandomUsers count={10} />,
    document.getElementById("react-container")
);