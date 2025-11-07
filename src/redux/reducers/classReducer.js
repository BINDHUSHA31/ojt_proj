import {
  ADD_CLASS,
  DELETE_CLASS,
  SET_ALL_CLASSES,
  SET_CLASS_BY_ID,
  UPDATE_CLASS
} from "../actions/classActions";

const initialState = {
  classes: [],
  classObj: null,
};

const classReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_CLASS:
      return { ...state, classes: [...state.classes, action.payload] };
    case DELETE_CLASS:
      return { ...state, classes: state.classes.filter(c => c.id !== action.payload.id) };
    case SET_ALL_CLASSES:
      return { ...state, classes: action.payload };
    case SET_CLASS_BY_ID:
      return { ...state, classObj: action.payload };
    case UPDATE_CLASS:
      return {
        ...state,
        classes: state.classes.map(c =>
          c.id === action.payload.id ? action.payload : c
        )
      };
    default:
      return state;
  }
};

export default classReducer;
