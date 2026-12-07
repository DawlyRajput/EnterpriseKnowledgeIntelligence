
// import axios from "axios";
// import type {
//   AxiosError,
//   InternalAxiosRequestConfig
// } from "axios";
// const api = axios.create({
//   baseURL: "http://localhost:8000/api",
//   withCredentials: true,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Keep access token in memory, never localStorage.
// let accessToken: string | null = null;

// export const setAccessToken = (token: string | null) => {
//   accessToken = token;
// };

// export const getAccessToken = () => accessToken;

// // Add access token to requests.
// api.interceptors.request.use((config) => {
//   if (accessToken) {
//     config.headers.Authorization = `Bearer ${accessToken}`;
//   }

//   return config;
// });

// // Automatically refresh expired access tokens.
// let refreshPromise: Promise<string> | null = null;

// api.interceptors.response.use(
//   (response) => response,

//   async (error: AxiosError) => {
//     const originalRequest =
//       error.config as InternalAxiosRequestConfig & {
//         _retry?: boolean;
//       };

//     if (
//       error.response?.status !== 401 ||
//       !originalRequest ||
//       originalRequest._retry ||
//       originalRequest.url?.includes("/auth/login") ||
//       originalRequest.url?.includes("/auth/register") ||
//       originalRequest.url?.includes("/auth/refresh") ||
//       originalRequest.url?.includes("/auth/logout")
//     ) {
//       return Promise.reject(error);
//     }

//     originalRequest._retry = true;

//     try {
//       if (!refreshPromise) {
//         refreshPromise = api
//           .post("/auth/refresh")
//           .then((response) => {
//             const newToken = response.data.access_token;
//             setAccessToken(newToken);
//             return newToken;
//           })
//           .finally(() => {
//             refreshPromise = null;
//           });
//       }

//       const newToken = await refreshPromise;

//       originalRequest.headers.Authorization = `Bearer ${newToken}`;

//       return api(originalRequest);

//     } catch (refreshError) {
//       setAccessToken(null);

//       window.dispatchEvent(
//         new Event("auth:unauthorized")
//       );

//       return Promise.reject(refreshError);
//     }
//   }
// );

// export default api;
