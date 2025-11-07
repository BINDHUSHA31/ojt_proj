import {
  ASSIGN_USER_TO_CLASS,
  REMOVE_USER_FROM_CLASS,
  SET_USERS_BY_CLASS,
  SET_CLASSES_BY_USER,
  SET_ALL_CLASSES_WITH_USERS
} from "../actions/assignActions";

const initialState = {
  classUsers: [],
  userClasses: [],
  allAssignments: [],
};

const assignReducer = (state = initialState, action) => {
  switch (action.type) {
    case ASSIGN_USER_TO_CLASS:
      return { ...state }; // If you want to update state optimistically, do it here
    case REMOVE_USER_FROM_CLASS:
      return { ...state };
    case SET_USERS_BY_CLASS:
      return { ...state, classUsers: action.payload };
    case SET_CLASSES_BY_USER:
      return { ...state, userClasses: action.payload };
    case SET_ALL_CLASSES_WITH_USERS:
      return { ...state, allAssignments: action.payload };
    default:
      return state;
  }
};

export default assignReducer;
