import { removeColorAction, rateColorAction } from "../../redux/actions";
import { ColorList } from "../color-list.component";
import { connect } from 'react-redux';

const mapStateToProps = state => 
({
    colors: [...state.colors].sort(sortFunction(state.sort))
});

const mapDispatchToProps = dispatch => 
({
    onRemove(id) {
        dispatch(removeColorAction(id));
    },
    onRate(id, rating) {
        dispatch(rateColorAction(id, rating));
    }
});

export const Colors = connect( // conect es una fucion de alto order que compone 2 funciones.
    mapStateToProps,
    mapDispatchToProps
)(ColorList);