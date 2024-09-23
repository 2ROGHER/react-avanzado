import Dispatcher from 'flux'; // remember to install 'flux'

class  CountDownDispatcher extends Dispatcher {
    handleAction(action) {
        console.log('dispatching action: ' + action);
        this.dispatch({
            payload: 'VIEW_ACTION', // el 'key' del objeto puede ser llamaddo 'source' tambien.
            action,
        })
    }
};

export default CountDownDispatcher;