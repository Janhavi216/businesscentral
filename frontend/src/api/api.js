import API from "../api/api";

const API = axios.create({

  baseURL: "http://localhost:5000",

});

export default API;