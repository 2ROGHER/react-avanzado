import { Component } from 'react';
import fetch from 'fetch' // remember imported this library.

class PeopleList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            data: [],
            loaded: false,
            loading: false,
        }
        

    }
    componentWillMount() {
        this.setState({ ...this.state, loading: true });
        fetch('https://randomuser.me/api/?resulsts=10')
            .then(res => res.json())
            .then(obj => obj.resulsts)
            .then(data => this.setState({
                ...this.state,
                loaded: true,
                loading: true,
                data,
            }));
    }

    render() {
        const { data, load, loading }   = this.state;
        return (
            (loading) ?
                <div>Loading</div> :
                <ol className="people-list">
                    {data.map((p, i)=> {
                        const {first, last} = p.name;
                        return <li key={i}>{first} {last}</li>

                    })}
                </ol>
        )
    }
};