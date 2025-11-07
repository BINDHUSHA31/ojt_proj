import { combineReducers } from "redux";
import userReducer from "./userReducer";
import classReducer from "./classReducer";
import assignReducer from "./assignReducer";

export default combineReducers({
  users: userReducer,
  classes: classReducer,
  assign: assignReducer,
});
