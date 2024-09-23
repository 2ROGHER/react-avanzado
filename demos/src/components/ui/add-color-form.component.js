//TODO: Implement the form component.
/**
 * Cuando el 'user' agrega un nuevo colo a la lista y envia el 'ssubmit' del formulario 
 * 'onNewColor' callback es invocado o llamdo con el nuevo titulo el le nuevo color obtenido de la entrada del 'user'
 * @param {*} param0 
 * @returns 
 */

import { addColorAction } from "../../redux/actions";

// implementacion sin usar Redux ni Hancing
const AddColorForm = ({ color = "", title = "", onNewColor = f => f }) =>
    <form>

    </form>



// Implementacion usando Redux
const AddColorFormRedux = ({ store }) => {
    let _title, _color;

    const submit = e => {
        e.preventDefault();
        store.dispatch(addColorAction(_title, _color)); // despachamos la accion para crear un nuevo color objeto.
        _title = "";
        _color = "#000";
        _title.focus();
    }

    return (
        <form className="add-color" onSubmit={submit}>
            <input type="text" name="title" ref={input => _title = input} placeholder="color title..." required />
            <input type="color" name="color" ref={input => _color = input} required />
            <button type="button">add</button>
        </form>
    )
};


const AddColorFormReduxContext = (props, { store }) => {
    let _title, _color; // Define the color and title properties.

    const submit = e => {
        e.preventDefault();
        store.dispatch(addColorAction(_title, _color)); // despachamos la accion para crear un nuevo color objeto.
        _title = "";
        _color = "#000";
        _title.focus();
    }

    return (
        <form className="add-color" onSubmit={submit}>
            <input type="text" name="title" ref={input => _title = input} placeholder="color title..." required />
            <input type="color" name="color" ref={input => _color = input} required />
            <button type="button">add</button>
        </form>
    )
};

AddColorFormReduxContext.contextTypes = {
    store: PropTypes.object,
};

export default AddColorForm;