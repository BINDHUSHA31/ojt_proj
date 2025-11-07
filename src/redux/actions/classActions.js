import { server_request, REQUEST_TYPE } from "../../axios";

// Action types
export const ADD_CLASS = "ADD_CLASS";
export const DELETE_CLASS = "DELETE_CLASS";
export const SET_ALL_CLASSES = "SET_ALL_CLASSES";
export const SET_CLASS_BY_ID = "SET_CLASS_BY_ID";
export const UPDATE_CLASS = "UPDATE_CLASS";

// Add a class
export const addClass = (cls) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.POST,
      `/class`,
      cls
    );
    dispatch({ type: ADD_CLASS, payload: response.data });
  } catch (error) {
    console.error("Error adding class", error);
  }
};

// Delete a class
export const deleteClass = (id) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.DELETE,
      `/class/${id}`
    );
    dispatch({ type: DELETE_CLASS, payload: response.data });
  } catch (error) {
    console.error("Error deleting class", error);
  }
};

// Get all classes
export const getAllClasses = () => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.GET,
      `/class`
    );
    dispatch({ type: SET_ALL_CLASSES, payload: response.data });
  } catch (error) {
    console.error("Error fetching all classes", error);
  }
};

// Get class by ID
export const getClassById = (id) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.GET,
      `/class/${id}`
    );
    dispatch({ type: SET_CLASS_BY_ID, payload: response.data });
  } catch (error) {
    console.error("Error fetching class by id", error);
  }
};

// Update class
export const updateClass = (id, cls) => async dispatch => {
  try {
    const response = await server_request(
      REQUEST_TYPE.PUT,
      `/class/${id}`,
      cls
    );
    dispatch({ type: UPDATE_CLASS, payload: response.data });
  } catch (error) {
    console.error("Error updating class", error);
  }
};
