import {createStore} from 'redux';
import ProductReducer from './Reducer/ProductReducer.js';
import {CartsReducer} from './Reducer/CartReducer.js';
import {combineReducers} from 'redux';
import { persistStore, persistReducer } from 'redux-persist'
// import storage from 'redux-persist/lib/storage'
// import storage from "redux-persist/lib/storage";
import storageImport from "redux-persist/lib/storage";

const storage = storageImport.default || storageImport;

console.log(storage);
console.log(typeof storage.getItem);
const st = combineReducers({
    P:ProductReducer,
    C:CartsReducer
})

const persistConfig = {
  key: 'root',
  storage,
}
// console.log(local);

 
const persistedReducer = persistReducer(persistConfig, st
    
)
const Store = createStore(
    persistedReducer
);
let persistedStored = persistStore(Store)

export {Store,persistedStored};