import React from 'react';
import Expandable from './expandable-hoc.component';

export class MenuButton extends Component {
    // Inicializamos los valores  del estado
    componentWillReceiveProps(nextProps) {
        const collapsed =
            (nextProps.collapsed && nextProps.collapsed === true) ?
                true :
                false;

        this.setState({ collapsed: collapsed });
    }

    render() {
        const { children, collapsed, txt, expandCollapse } = this.props;
        return(
            <div className="pop-button">
                <button onClick={expandCollapse}>{txt}</button>
                {(!collapsed) ? 
                    <div className="pop-up">{children}</div> :
                    ""
                }
            </div>
        )
    }

};


const PopUpButton = Expandable(MenuButton);

render(
    <PopUpButton hidden={true} txt="toggle popup" >
        <h1>Hidden Content</h1>
        <p>This content will start off hidden</p>
        <PopUpButton />
    </PopUpButton>,
    document.getElementById("react-container")
);

