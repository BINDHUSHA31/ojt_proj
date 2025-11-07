import { configureStore } from "@reduxjs/toolkit";
import RootReducer from "./reducers/rootReducer";
import { persistReducer, persistStore } from "redux-persist";
import storage from 'redux-persist/lib/storage';

const persistConfig = {
    key : "root",
    storage,
    whitelist : []
};

const persistedReducer = persistReducer(persistConfig,RootReducer);

export const store = configureStore({
    reducer : persistedReducer
})

export const persistor = persistStore(store);
export default store;