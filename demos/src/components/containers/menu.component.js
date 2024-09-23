
import { SortMenu } from '../../ui/sort-menu.component';;

export const Menu = (props, { store }) =>
    <SortMenu
        sort={store.getState().sort} // recupera el estado y lo envia a los hijos.
        onSelect={sortBy => store.dispatch(sortColors(sortBy))}
    />;

Menu.contextTypes = {
    store: PropTypes.object,
};