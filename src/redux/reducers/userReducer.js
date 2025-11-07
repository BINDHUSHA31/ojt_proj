import {
  ADD_USER,
  DELETE_USER,
  SET_ALL_USERS,
  SET_USER_BY_ID,
  //SET_USER_BY_TYPE,
  UPDATE_USER,
  GET_USERS_BY_TYPE_REQUEST,
  GET_USERS_BY_TYPE_SUCCESS,
  GET_USERS_BY_TYPE_FAILURE,
} from "../actions/userActions";

const initialState = {
  users: [],
  usersByType: [],
  user: null,
};

const userReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_USER:
      return { ...state, users: [...state.users, action.payload] };
    case DELETE_USER:
      return { ...state, users: state.users.filter(u => u.id !== action.payload.id) };
    case SET_ALL_USERS:
      return { ...state, users: action.payload };
    case SET_USER_BY_ID:
      return { ...state, user: action.payload };
    // case SET_USER_BY_TYPE:
    //    return { ...state, user: action.payload };
    case UPDATE_USER:
      return {
        ...state,
        users: state.users.map(u =>
          u.id === action.payload.id ? action.payload : u
        )
      };
      case GET_USERS_BY_TYPE_REQUEST:
      return {
        ...state,
        loading: true,
        error: "",
      };
    case GET_USERS_BY_TYPE_SUCCESS:
      return {
        ...state,
        loading: false,
        usersByType: action.payload || [],
        error: "",
      };
    case GET_USERS_BY_TYPE_FAILURE:
      return {
        ...state,
        loading: false,
        usersByType: [],
        error: action.payload,
      };
    default:
      return state;
  }
};

export default userReducer;
