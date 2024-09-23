
/**
 * La unica razon por la que usamos 'estados locales' es para poder almacenar datos con las que podamos trabajar y para
 * poder cambiar estados del componente que requiren ser modificados pero internamente en le propio componente.
 */
export class HiddenMessage extends Component {
    constructor(props) {
        super(props);
        this.state = {
            hidden: (props.hide) ? props.hide : true
        };
    }

    componentWillReceiveProps(nextProps) {
        this.setState({hidden: nextProps.hide}); // en este caso actualizaremos el estado del componente solo
        // cuando las propieades 'props' que envia el padre cambian, de lo contario no.
    };

    // En este caso ya no tendriamos que usar  el estado sino agregmos dos metodos para guardar y 
    // gestionar el estado pero del padre.
    hide() {
        const hidden = true;
        this.setState({hidden: hidden});
    }

    show() {
        const hidden = false;
        this.setState({hidden: hidden});
    }


    render() {
        const { children } = this.props; // en este caso tenemos un 'props' que por defecto es 'children' que hace referencia al hijo que se le pasa.
        const { hidden } = this.state;
        return (
            <p onMouseEnter={this.show} onMouseLeave={this.hide}>
                {(hidden) ?
                    children.replace(/[a-ZA-Z0-9]/g, 'x') : // he aqui una expresion regular para matchear strings.
                    children
                }
            </p>
        )
    };
};