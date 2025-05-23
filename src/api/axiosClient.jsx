import axios from "axios";
// import { useNavigate } from "react-router";
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  // baseURL: "http://65.2.177.229:5000/api",
  headers: {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Credentials": true,
  },
});
axiosClient.interceptors.request.use(
  function (config) {
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);
axiosClient.interceptors.response.use(
  response => {
    // If the response is successful, just return the response
    return response;
  },
  error => {
      console.log("error:",error)
    if (error.response && error.response.status === 401) {
        alert("Session expired !")
        window.location.replace('/')
        localStorage.clear();
     
    }
    return Promise.reject(error);
  }
);


export default axiosClient;
