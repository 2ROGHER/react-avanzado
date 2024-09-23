import { rateColorAction, removeColorAction } from "../../redux/actions";
import {ColorList} from '../ui/colors-list.component';

export const Colors = (props, { store }) => {
    const { colors, sort } = props.getState();
    const sortedColors = [...colors].sort(sortFunction(sort));
    return (
        <ColorList
            colors={sortedColors}
            onRemove={id => store.dispatch(removeColorAction(id))}
            onRate={(id, rating) => store.dispatch(rateColorAction(id, rating))}
        />
    )
};

// Here types.