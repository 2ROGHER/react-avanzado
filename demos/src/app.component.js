import { v4 } from 'uuid';
import { AddColorForm } from './components/add-color-form.component';
import { ColorList } from './components/color-list.component';
import colors from './mook/data-state';
import { Colors } from './components/containers/colors.component';

// AppComponent sin Redux y Props store

class App extends Component {
    constructor(props) {
        super(props);
        this.state = {
            colors: [...colors], // inicializamos el estado de la aplicacion con los datos del colores establecidso.
        };

        this.addColor = this.addColorForm.bind(this);
        this.rateColor = this.rateColor.bind(this);
        this.removeColor = this.removeColor.bind(this);
    }

    // Metodo para agregar colores a la lista 
    addColor(title, color) {
        const colors = [
            ...this.state.colors,
            {
                id: v4(),
                title,
                color,
                rating: 0,
            }
        ];
        this.setState({ colors });
    }

    rateColor(id, rating) {
        const colors = this.state.colors.map(color =>
            (color.id !== id) ?
                color :
                {
                    ...color,
                    rating
                }
        );
        this.setState({ colors });
    }

    removeColor(id) {
        const colors = this.state.colors.filter(
            color => color.id !== id
        );

        this.setState({ colors });
    }


    render() {
        const { colors } = this.props;
        /* Le pasamos el metodo callback como 'props' al component */
        return (
            <div className="app">
                <AddColorForm store={store} />
                <AddColorForm store={store} />
                <ColorList store={store} />
            </div>
        )
    }

};

// AppComponent con Redux y Context
export class AppRedux extends Component {
    // ESte es un ciclo de vida de un componente
    getChildContext() {
        // retorn un objeto que define el context
        return {
            store: this.props.store, // se pasa el (store) como props.
        }
    }

    componentWillMount() {
        // el paso final es, subscribirse al 'store' y actualizar el arbol de componentes
        // cada vez el estado del 'store' es actualizado.
        this.unsubscribe = store.unsubscribe(
            () => this.forceUpdate()
        );
    }

    componentWillUnmount() {
        this.unsubscribe();
    }

    render() {
        const { colors, sort } = this.props;
        const sortedColors = [...colors].sort(sortFunction(sort))
        return (
            <div className="app">
                <AddColorForm />
                <AddColorForm />
                <ColorList sortedColors={sortedColors} />
            </div>
        )
    }

};

App.childContextTypes = {
    store: PropTypes.object.isRequired,
};


// Version primera sin uso de redux ni hancing

class App extends Component {
    constructor(props) {
        super(props);
        this.state = {
            colors: [...colors], // inicializamos el estado de la aplicacion con los datos del colores establecidso.
        };

        this.addColor = this.addColorForm.bind(this);
        this.rateColor = this.rateColor.bind(this);
        this.removeColor = this.removeColor.bind(this);
    }

    // Metodo para agregar colores a la lista 
    addColor(title, color) {
        const colors = [
            ...this.state.colors,
            {
                id: v4(),
                title,
                color,
                rating: 0,
            }
        ];
        this.setState({ colors });
    }

    rateColor(id, rating) {
        const colors = this.state.colors.map(color =>
            (color.id !== id) ?
                color :
                {
                    ...color,
                    rating
                }
        );
        this.setState({ colors });
    }

    removeColor(id) {
        const colors = this.state.colors.filter(
            color => color.id !== id
        );

        this.setState({ colors });
    }


    render() {
        const { colors } = this.props;
        /* Le pasamos el metodo callback como 'props' al component */
        return (
            <div className="app">
                <AddColorForm onNewColor={addColor} />
                <ColorList colors={colors} onRate={this.rateColor} onRemove={this.removeColor} />
            </div>
        )
    }

};

// Version con Container y Presentational componentes
export class AppRedux extends Component {
    // ESte es un ciclo de vida de un componente
    getChildContext() {
        // retorn un objeto que define el context
        return {
            store: this.props.store, // se pasa el (store) como props.
        }
    }

    componentWillMount() {
        // el paso final es, subscribirse al 'store' y actualizar el arbol de componentes
        // cada vez el estado del 'store' es actualizado.
        this.unsubscribe = store.unsubscribe(
            () => this.forceUpdate()
        );
    }

    componentWillUnmount() {
        this.unsubscribe();
    }

    render() {
        const { colors, sort } = this.props;
        const sortedColors = [...colors].sort(sortFunction(sort))
        return (
            <div className="app">
                <Menu />
                <NewColor />
                <ColorList sortedColors={sortedColors} />
            </div>
        )
    }

};

// AppComponent implemented with React-Redux 
// Al proveer el (store) mediante context-provider podemos dejar como stateless functional component el App.
import { Provider } from ' react-redux'; // import from react-redux first

const App = () => 

    <div className="app">
        <Menu /> 
        <NeewColor />
        <Colors />
    </div>

ReactDOM.render(
    <Provider store={store}>
        <App />
    </Provider>,
    document.getElementById('react-container')
);


export default App;