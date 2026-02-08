import axios from "axios";
const BASE_URL = "https://jsonplaceholder.typicode.com";

const api = axios.create({
    baseURL: `${BASE_URL}`,
    headers: { 'Content-type': 'application/json charset=UTF-8' }

})

export default api;
