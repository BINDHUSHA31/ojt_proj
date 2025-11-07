import axios from "axios";

const URL = "http://localhost:8031";

export const REQUEST_TYPE = {
    GET : 'GET',
    POST :'POST',
    PUT : 'PUT',
    DELETE : 'DELETE'
};

export const server_request = (method,url,data) => {
    return axios({method,url : URL+url,data});
}

