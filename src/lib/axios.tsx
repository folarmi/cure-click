/* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// /* eslint-disable @typescript-eslint/no-unused-vars */
// import axios, { AxiosInstance } from "axios";

// const api: AxiosInstance = axios.create({
//   baseURL: import.meta.env.VITE_BASE_URL,
// });

// let isRefreshing = false;
// let failedQueue: any[] = [];

// const processQueue = (error: any, token: string | null = null) => {
//   failedQueue.forEach((prom) => {
//     if (error) {
//       prom.reject(error);
//     } else {
//       prom.resolve(token);
//     }
//   });

//   failedQueue = [];
// };

// api.interceptors.request.use(
//   async (config) => {
//     try {
//       const token = sessionStorage.getItem("token");
//       if (token) {
//         const headers = { ...config };
//         headers.headers.Authorization = `Bearer ${token}`;
//         return headers;
//       }
//       return config;
//     } catch (error) {
//       return config;
//     }
//   },
//   (error) => Promise.reject(error)
// );

// api.interceptors.request.use(
//   (config) => {
//     const token = sessionStorage.getItem("token");
//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     const protectedRoutes = [
//       `auth/${import.meta.env.VITE_KEY_CLOAK}/token`,
//       "appointment/api/doctors/create-account",
//       "/appointment/api/patients/create-account",
//       "/public-endpoint",
//     ];

//     const isProtectedRoute = protectedRoutes.some((route) =>
//       originalRequest.url.includes(route)
//     );

//     if (error?.response?.status === 401 && !originalRequest._retry) {
//       if (isProtectedRoute) {
//         return Promise.reject(error);
//       }

//       if (isRefreshing) {
//         return new Promise(function (resolve, reject) {
//           failedQueue.push({ resolve, reject });
//         })
//           .then((token) => {
//             originalRequest.headers["Authorization"] = "Bearer " + token;
//             return axios(originalRequest);
//           })
//           .catch((err) => Promise.reject(err));
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       const refreshToken = sessionStorage.getItem("refresh_token");

//       if (!refreshToken) {
//         sessionStorage.removeItem("token");
//         window.location.href = "/login";
//         return Promise.reject(error);
//       }

//       try {
//         const response = await axios.post(
//           `${import.meta.env.VITE_BASE_URL}/auth/refresh`,
//           {
//             refresh_token: refreshToken,
//           }
//         );

//         const { access_token, refresh_token: newRefreshToken } = response.data;

//         sessionStorage.setItem("token", access_token);
//         if (newRefreshToken) {
//           sessionStorage.setItem("refresh_token", newRefreshToken);
//         }

//         api.defaults.headers.common["Authorization"] = "Bearer " + access_token;
//         originalRequest.headers["Authorization"] = "Bearer " + access_token;
//         processQueue(null, access_token);
//         return api(originalRequest);
//       } catch (err) {
//         processQueue(err, null);
//         sessionStorage.removeItem("token");
//         sessionStorage.removeItem("refresh_token");
//         window.location.href = "/login";
//         return Promise.reject(err);
//       } finally {
//         isRefreshing = false;
//       }
//     }

//     return Promise.reject(error);
//   }
// );

// export default api;

import axios, { AxiosInstance, AxiosRequestConfig, AxiosError } from "axios";

const api: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: any) => void;
}> = [];

const processQueue = (
  error: AxiosError | null,
  token: string | null = null
) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

// Single request interceptor
api.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token");
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
      // config.headers.Authorization = `Bearer ${token}jjjj`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    const protectedRoutes = [
      `auth/${import.meta.env.VITE_KEY_CLOAK}/token`,
      "appointment/api/doctors/create-account",
      "appointment/api/patients/create-account",
      "public-endpoint",
    ];

    const isProtectedRoute = protectedRoutes.some((route) =>
      originalRequest.url?.includes(route)
    );

    // If it's a 401 error and not a protected route and not a retry
    if (
      error.response?.status === 401 &&
      !originalRequest._retry
      // && !isProtectedRoute
    ) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers = originalRequest.headers || {};
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      const refreshToken = sessionStorage.getItem("refresh_token");

      if (!refreshToken) {
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("refresh_token");
        // window.location.href = "/login";
        return Promise.reject(error);
      }

      try {
        // Keycloak refresh token request
        const params = new URLSearchParams();
        params.append("client_id", import.meta.env.VITE_CLIENT_ID);
        params.append("client_secret", import.meta.env.VITE_CLIENT_SECRET);
        params.append("grant_type", import.meta.env.VITE_REFRESH_TOKEN);
        params.append("refresh_token", refreshToken);

        const response = await axios.post(
          `${import.meta.env.VITE_BASE_URL}/auth/${
            import.meta.env.VITE_KEY_CLOAK
          }/token`,
          params,
          {
            headers: {
              "Content-Type": "application/x-www-form-urlencoded",
            },
          }
        );
        console.log("[Refresh Token] Success:", response.data);
        const { access_token, refresh_token: newRefreshToken } = response.data;

        // Store new tokens
        sessionStorage.setItem("token", access_token);
        if (newRefreshToken) {
          sessionStorage.setItem("refresh_token", newRefreshToken);
        }

        // Update default headers
        api.defaults.headers.common["Authorization"] = `Bearer ${access_token}`;

        // Process queued requests
        processQueue(null, access_token);

        // Retry original request
        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return api(originalRequest);
      } catch (err) {
        processQueue(err as AxiosError, null);
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("refresh_token");
        // window.location.href = "/login";
        return Promise.reject(err);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
