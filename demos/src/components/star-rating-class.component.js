const { default: Star } = require("./star.component");

const StarRating = createClass({
    displayName: 'StarRating',
    propTypes: {
        totalStars: PropTypes.number,
    },
    getDefaultProps() {
        return {
            totalStars: 5,
        };
    },
    getInitialState() {
        return {
            starsSelected: 0, // Este es el estado inicial
        };
    },

    componentWillMount() {
        const { starsSelected } = this.props;
        if(starsSelected) {
            this.setState({ starsSelected });
        }
    },

    change(starsSelected) {
        this.setState({ starsSelected }); // Existe un metodo para definir el estado.
    },
    render() {
        const { totalStars } = this.props;
        const { starsSelected } = this.state; // esta es el objeto que se crea que hace referencia al estado

        return (
            <div className="star-rating">
                {
                    [...Array(totalStars)].map((n, i) => (
                        <Star key={i} selected={i < starsSelected} onClick={() => this.change(i + 1)}></Star>
                    ))
                }
                <p>{starsSelected} of {totalStars}</p>
            </div>
        )
    }



});






class StarRatingClass extends Component {

    constructor(props) {
        super(props); // se llaman al constructor del padre
        this.state = {
            starsSelected: props.starsSelected | 0, // usamos las 'props'  que se pasan para poder emular e inicializar los valores del estado del componente.
        }
        // Vinculamos el metodo 'change' para que este tenga un acceso al alcance del 'this' en este componente.
        this.change = this.change.bind(this);
    }

    change(starsSelected) {
        this.setState({ starsSelected }); // El estado solo puede ser cambiado mediante la llamada de la funcon 'setState'
    }

    render() {
        const { totalStars } = this.props; // obtiene la cantidad de 'estrelas' que se han de pasar como 'props'
        const { starsSelected } = this.state; // desestructura del estado 
        return (
            <div className="star-rating">
                {[...Array(totalStars)].map((n, i) =>
                    <Star key={i}
                        selected={i < starsSelected}
                        onClick={() => this.change(i + 1)}
                    />
                )}
                <p>{starsSelected} of {totalStars} stars</p>
            </div>
        )
    }

}

StarRating.propTypes = {
    totalStars: PropTypes.number
}
StarRating.defaultProps = {
    totalStars: 5
}

export { StarRating, StarRatingClass };



// Al final podemos renderizar el 'RatingStars' component
render(
    <StarRating totalStars={7} starsSelected={3} />,
    document.getElementById('react-container')
);