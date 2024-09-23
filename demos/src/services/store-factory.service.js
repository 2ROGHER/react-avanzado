import { createStore, combineReducers, applyMiddleware } from 'redux';

import { colorsReducer, colorRecuder, sortReducer } from '../redux/reducers;'

import { initialState } from './initialState';

const logger = store => next => action => {
    let result;
    console.groupCollapsed("dispatching", action.type);
    console.log('prev state', store.getState);
    console.log('action', action);
    result = next(action); // magia del middleware
    console.log('next state', store.getState());
    console.groupEnd();
}

const saver = store => next => action => {
    let result = next(action);
    localStorage['index-store'] = JSON.stringify(store.getState());
    return result;
}

const storeFactory = (initialState = stateData) =>
    applyMiddleware(logger, saver)(createStore)(
        combineReducers({ colorRecuder, sortReducer }),
        (localStorage['redux-store']) ?
            JSON.parse(localStorage['redux-store']) :
            stateData
    );

export default storeFactory;