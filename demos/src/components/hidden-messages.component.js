import { HiddenMessage } from "./hidden-message.component";

export class HiddenMessages extends Component {
    constructor(props) {
        super(props);
        this.state = {
            messages: [
                "The crow crows after midnight",
                "Bring a watch and dark clothes to the spot",
                "Jericho Jericho Go"
            ],
            showing: -1,
        };
    }
    componentWillMount() {
        this.interval = setInterval(() => {
            let { showing, messages } = this.state;
            showing = (++showing >= messages.length) ?
                -1 :
                showing;
            this.setState({ showing });

        }, 3000);// la vista de los mensajes cambia cada tres segundos.
    }
    componentWillUnmount() {
        clearInterval(this.interval);
    }
    render() {
        const { messages, showing } = this.state;
        return (
            <div className="hidden-messages">
                {messages.map((m, i) => 
                    <HiddenMessage key={i} hide={i!=showing}>{m}</HiddenMessage>
                )}
            </div>
        )
    };
};