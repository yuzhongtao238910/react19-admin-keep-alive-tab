import { createStore, combineReducers } from "redux";
import { enumReducer } from "./reducers/enumReducer";
import { userReducer } from "./reducers/userReducer";

const reducers = combineReducers({
    enum: enumReducer,
    user: userReducer,
});

export const store = createStore(reducers);
