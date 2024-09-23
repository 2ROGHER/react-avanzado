import { getFakeMembers } from '../services/get-fake-members.service';

class MemberList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            member: [],
            loading: false,
            error: null,
        };
    }
    componentWillMount() {
        this.setState({ loading: true });
        getFakeMembers(this.props.count).then(
            members => {
                this.setState({ members, loading: false })
            },
            error => {
                this.setState({ error, loading: false });
            }
        )
    }
    componentWillUpdate() {
        console.log('updating lifecycle');
    }
    render() {
        const { members, loading, error } = this.state
        return (
            <div className="member-list">
                {(loading) ?
                    <span>Loading Members</span> :
                    (members.length) ?
                        members.map((user, i) =>
                            <Member key={i} {...user} />
                        ) :
                        <span>0 members loaded...</span>
                }
                {(error) ? <p>Error Loading Members: error</p> : ""}
            </div>
        )
    }

}; 
export default MemberList;