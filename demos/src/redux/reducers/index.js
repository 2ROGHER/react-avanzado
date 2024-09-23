import { ADD_COLOR, RATE_COLOR, REMOVE_COLOR, SORT_COLOR } from "../action-types";

export const colorReducer = (state = {}, action) => {// 'state' is called initial state. This is used to update the state with the payload aaction passed as an argument.
    switch (action.type) {
        case ADD_COLOR:
            return {
                id: action.id,
                title: action.title,
                color: action.color,
                timestamp: action.timestamp,
                rating: 0
            }
        case RATE_COLOR:
            return (state.id !== action.id) ?
                state :
                {
                    ...state,
                    rating: action.rating
                }
        default:
            return state;
    }
};

export const colorsReducer = (state = [], action) => {
    switch (action.type) {
        case ADD_COLOR:
            return [
                ...state,
                colorReducer({}, action) // call the colorReducer functin to create new color object.
            ];

        case RATE_COLOR:
            return state.map(c => colorReducer(c, action)); // Aqui estamos componiendo tanto la funcion de 'colorReducer' y 'colorsReducer' funciones.

        case REMOVE_COLOR:
            return state.filter(c => c.id !== action.id);

        default:
            return state;
    }
};

export const sortReducer = (state = "SORTED_BY_DATE", action) => {
    switch(action.type) {
        case SORT_COLOR: 
            return action.payload;
        
        default: 
            return state;
    }
};