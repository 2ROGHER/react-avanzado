import { rateColorAction, removeColorAction } from "../redux/actions";

const Color = ({ title, color, rating = 0, onRemove = f => f, onRate = f => f }) =>
    <section className="color">
        <h1>{title}</h1>
        <button onClick={onRemove}>X</button>
        <div className="color" style={{ background: color }}>

        </div>
        <div>
            <StarRating starsSelected={rating} onRate={onRate} />
        </div>
    </section>


export default Color;


class ColorClass extends Component {
    constructor(props) {
        super(props);
    }

    componentWillMount() {
        this.style = { background: "#CCC" };
    }
    // Como el background de todos los 'Color' components son de color gris cuando se monta y se renderiza
    // Podemos agregar un 'componentWillUpdate' para poder limpiar el color de fondo justo antes de que el color 'estado' se actualize.
    componentWillUpdate(nextProps) {
        // estos son buenos lugares para interactuar con el DOM

        this.style = null; // actualizamos el estado del 'style' para limpiar el color cuando se actulaiza el estado.
        this.refs.title.style.color = 'white';
        this.refs.style.backgroundColor = "red";
        alert(`${title}: rating  ${rating} -> ${nextProps.rating}`);
    }
    /**
     *Estos metodos nos permiten mejorar el 'rendimiento' de nuestra aplicacion.
     * evitando la actualizacion de la vista mediante la actualizacion de estados innecearios.
     */
    // Mejorando el rendimiento de nuestra componente
    // evitando que se realicen actualizacioes inncesarias cuando no hay cambios en el estaod
    shouldComponentUpdate(nextProps) {
        const { rating } = this.props;
        return rating !== nextProps.rating; // return true or false/
    }
    // estos son buenos lugares para interactuar con el DOM
    componentDidUpdate(prevProps) {
        const { title, rating } = this.props
        const status = (rating > prevProps.rating) ? 'better' : 'worse'
        console.log(`${title} is getting ${status}`)
        this.refs.title.style.backgroundColor = "";
        this.refs.title.style.color = "black";

    }


    render() {
        const { title, rating, color, onRate } = this.props;
        return (
            <section className="color" style={this.style}>
                <h1 ref="title">{title}</h1>
                <div className="color"
                    style={{ backgroundColor: color }}>
                </div>
                <StarRating starsSelected={rating}
                    onRate={onRate} />
            </section>
        );

    }

};

// Color component implementation with Context Store 
/// Nota: Cada comoponente que se defina, se dice que es una instancia del (componente de React);
class ColorClass extends Component {

    render() {
        const { id, title, color, rating, timestamp } = this.props;
        const { store } = this.context; // recuperamos el estado del context, para esto se tiene que definir las (ContextTypes) en este archivo.
        return (
            <section className="color" style={this.style}>
                <h1 ref="title">{title}</h1>
                <button onClick={() => store.dispatch(removeColorAction(id))}>X</button>
                <div className="color"
                    style={{ backgroundColor: color }}>
                </div>
                <TimeAgo timestamp={timestamp} />
                <StarRating
                    starsSelected={rating}
                    onRate={() => store.dispatch(rateColorAction(id, rating))}
                 />
            </section>
        );

    }

}

// Tenemos que definir el 'ContextTypes' para poder recuperar el 'state' del context
ColorClass.contextTypes = {
    store: PropTypes.object,
};