import { server_request, REQUEST_TYPE } from "../../axios";

// Action types
export const ADD_USER = "ADD_USER";
export const DELETE_USER = "DELETE_USER";
export const SET_ALL_USERS = "SET_ALL_USERS";
export const SET_USER_BY_ID = "SET_USER_BY_ID";
export const UPDATE_USER = "UPDATE_USER";
export const GET_USERS_BY_TYPE_REQUEST = "GET_USERS_BY_TYPE_REQUEST";
export const GET_USERS_BY_TYPE_SUCCESS = "GET_USERS_BY_TYPE_SUCCESS";
export const GET_USERS_BY_TYPE_FAILURE = "GET_USERS_BY_TYPE_FAILURE";

// Add a user
export const addUser = (user) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.POST,
      `/user`,
      user
    );
    dispatch({ type: ADD_USER, payload: response.data });
  } catch (error) {
    console.error("Error adding user", error);
  }
};

// Delete a user
export const deleteUser = (id) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.DELETE,
      `/user/${id}`
    );
    dispatch({ type: DELETE_USER, payload: response.data });
  } catch (error) {
    console.error("Error deleting user", error);
  }
};

// Get all users
export const getAllUsers = () => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.GET,
      `/user`
    );
    dispatch({ type: SET_ALL_USERS, payload: response.data });
  } catch (error) {
    console.error("Error fetching all users", error);
  }
};

// Get user by ID
export const getUserById = (id) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.GET,
      `/user/${id}`
    );
    dispatch({ type: SET_USER_BY_ID, payload: response.data });
  } catch (error) {
    console.error("Error fetching user by id", error);
  }
};

export const getUsersByTypeRequest = () => ({
  type: GET_USERS_BY_TYPE_REQUEST,
});

export const getUsersByTypeSuccess = (users) => ({
  type: GET_USERS_BY_TYPE_SUCCESS,
  payload: users,
});

export const getUsersByTypeFailure = (error) => ({
  type: GET_USERS_BY_TYPE_FAILURE,
  payload: error,
});

export const getUsersByType = (userType) => {
  return async (dispatch) => {
    dispatch(getUsersByTypeRequest());
    try {
      const response = await server_request(
        REQUEST_TYPE.GET,
        `/user/type/${encodeURIComponent(userType)}`
      );
      dispatch(getUsersByTypeSuccess(response.data));
    } catch (error) {
      dispatch(getUsersByTypeFailure(error.message || "Failed to fetch users"));
    }
  };
}

// Update user
export const updateUser = (id, user) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.PUT,
      `/user/${id}`,
      user
    );
    dispatch({ type: UPDATE_USER, payload: response.data });
  } catch (error) {
    console.error("Error updating user", error);
  }
};
