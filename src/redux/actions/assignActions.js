import { server_request, REQUEST_TYPE } from "../../axios";

// Action types
export const ASSIGN_USER_TO_CLASS = "ASSIGN_USER_TO_CLASS";
export const REMOVE_USER_FROM_CLASS = "REMOVE_USER_FROM_CLASS";
export const SET_USERS_BY_CLASS = "SET_USERS_BY_CLASS";
export const SET_CLASSES_BY_USER = "SET_CLASSES_BY_USER";
export const SET_ALL_CLASSES_WITH_USERS="SET_ALL_CLASSES_WITH_USERS"
// Assign user to class
export const assignUserToClass = (userId, classId) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.POST,
      `/userClasses/assign?userId=${userId}&classId=${classId}`
    );
    dispatch({ type: ASSIGN_USER_TO_CLASS, payload: response.data });
  } catch (error) {
    // handle error (optional: dispatch an error action)
    console.error("Error assigning user to class", error);
  }
};

// Remove user from class
export const removeUserFromClass = (userId, classId) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.DELETE,
      `/userClasses/remove?userId=${userId}&classId=${classId}`
    );
    dispatch({ type: REMOVE_USER_FROM_CLASS, payload: response.data });
  } catch (error) {
    console.error("Error removing user from class", error);
  }
};

// Get all users by class
export const getUsersByClass = (classId) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.GET,
      `/userClasses/class/${classId}/users`
    );
    dispatch({ type: SET_USERS_BY_CLASS, payload: response.data });
  } catch (error) {
    console.error("Error fetching users by class", error);
  }
};

// Get all classes by user
export const getClassesByUser = (userId) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.GET,
      `/userClasses/user/${userId}/classes`
    );
    dispatch({ type: SET_CLASSES_BY_USER, payload: response.data });
  } catch (error) {
    console.error("Error fetching classes by user", error);
  }
};

// Get all class-user assignments
export const allClassesWithUsers = () => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.GET,
      `/userClasses/get-all`
    );
    dispatch({ type: SET_ALL_CLASSES_WITH_USERS, payload: response.data });
  } catch (error) {
    console.error("Error fetching all class assignments", error);
  }
};
