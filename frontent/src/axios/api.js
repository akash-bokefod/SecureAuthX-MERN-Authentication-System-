import axios from "axios";

const api = axios.create({
  baseURL: "https://secure-auth-x-mern-authentication-s.vercel.app"
});

// 🔥 interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
if ((config.url !== "/login" || config.url !== "/signup") && token) {
  config.headers.Authorization = `Bearer ${token}`;
}

  return config;
});

export default api;
