import Expandable from "./expandable-hoc.component"

const ShowHiddenMessage = ({ children, collapsed, expandCollapsed}) => 
    <p onClick={expandCollapsed}>
        {(collapsed) ? 
            children.replace(/[a-zA-Z0-9]/g, "x") :
            children
        }
    </p>

const HiddenMessage =  Expandable(ShowHiddenMessage); // probar este componente en el HiddenMessages componete  que hemos definido anteriormente.

export default HiddenMessage;