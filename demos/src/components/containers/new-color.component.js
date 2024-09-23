import { addColorAction } from '../../redux/actions';
import { AddColorForm } from '../ui/add-color-form.component';

export const NewColor = (props, { store }) =>
    <AddColorForm
        onNewColor={(title, color) => store.dispatch(addColorAction(title, color))}
    />

    
NewColor.contextTypes = {
    store: PropTypes.object,
};
