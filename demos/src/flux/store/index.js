import { EventEmitter } from 'events';
// Este store almacena todo el 'estaod de la apicacion'

class CountDownStore extends EventEmitter {
    // Contador 5 segundo
    constructor(count = 5, dispatcher) {
        super();
        this._count = count;
        this.dispatcherIndex = dispatcher.register(
            this.dispatcherIndex.bind(this) // regitramos 
        );
    }

    get count() {
        return this._count;
    }

    dispatch(payload) {
        const { type, count } = payload.action;
        switch (type) {
            case "TICK": 
                this._count = this._count - 1;
                // Una vez que el estado de los datos han sido cambiados se emite evento a los componetes que sa han subscritos que el cambio esta hecho.
                this.emit("TICK", this._count);
                return true;
            case "RESET": 
                this._count = count;
                this.emit("RESET", this._count);
                return true;
        }
    }
};

export default CountDownStore;