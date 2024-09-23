const DataComponent = (ComposedComponent, url) => //este es realmente una funcion. el cual es considerado como HOC
    class DataComponent extends Component {
        constructor(props) {
            super(props)
            this.state = {
                data: [],
                loading: false, // controlan las llamadas a APIs de terceros.
                loaded: false
            }
        }
        componentWillMount() {
            this.setState({ loading: true })
            fetch(url)
                .then(response => response.json())
                .then(data => this.setState({
                    loaded: true,
                    loading: false,
                    data
                }))
        }
        render() {
            return (
                <div className="data-component">
                    {(this.state.loading) ?
                        <div>Loading...</div> : 
                        <ComposedComponent {...this.state} {...this.props} />}
                </div>
            )
        }
    }

export default DataComponent;