import { Component } from 'react'
import { render } from 'react-dom';

import fetch from 'fetch'; // instal first 'npm install fetch --save'

export class CountryList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            countryNames: [],
            loading: false
        };

    }
    componentDidMount() {
        this.setState({ loading: true });
        fetch('https://restcountries.eu/rest/v1/all')
            .then(res => res.json())
            .then(json => json.map(country => country.name))
            .then(countryNames =>
                this.setState({ countryNames, loading: false })
            )
            .finally(() => console.log('fetch finished!'));

    }

    render() {
        const { countryNames, loading } = this.state;
        return (
            (loading) ?
                <div>Loading country names...</div> :
                (!countryNames.length) ?
                    <div>No country names exist</div> :
                    <ul>
                        {countryNames.map((x, i) => <li key={i}>{x}</li>)}
                    </ul>
        )

    }
};