import { BrowserRouter as Router } from "react-router-dom";
import { useAuth } from "../hooks/auth/Auth";
import PublicRouting from "./public/PublicRouting";
import PrivateLayout from "../pages/private/Layout";
import { authActions } from "../redux/reducers/auth/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { authSelector } from "../redux/selectors/auth/authSelector";
import React, { useEffect, useState } from "react";
import { showToast } from "../components/toast/Toast";
import axiosClient from "../api/axiosClient";
import { CircularProgress } from "@mui/material";

// Create a queue for pending requests
let requestQueue = [];
let isRefreshing = false;

export const BaseRouting = () => {
  const { isLoggedIn, login, logout } = useAuth();
  const [isAppReady, setIsAppReady] = useState(false);
  const selector = useSelector(authSelector);
  const dispatch = useDispatch();

  // Interceptor to handle 401 responses
  useEffect(() => {
    const responseInterceptor = axiosClient.interceptors.response.use(
      response => response,
      async error => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
          if (isRefreshing) {
            // If already refreshing, add to queue
            return new Promise((resolve) => {
              requestQueue.push(() => {
                originalRequest._retry = true;
                resolve(axiosClient(originalRequest));
              });
            });
          }

          isRefreshing = true;
          originalRequest._retry = true;

          try {
            const refreshToken = localStorage.getItem("refreshToken");
            if (refreshToken) {
              await dispatch(authActions.refreshLogin({ token: refreshToken }));
              // Process queued requests
              requestQueue.forEach(cb => cb());
              requestQueue = [];
              return axiosClient(originalRequest);
            }
          } catch (refreshError) {
            logout();
            localStorage.clear();
            return Promise.reject(refreshError);
          } finally {
            isRefreshing = false;
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      axiosClient.interceptors.response.eject(responseInterceptor);
    };
  }, [dispatch, logout]);

  React.useEffect(() => {
    const initializeApp = async () => {
      const refreshToken = localStorage.getItem("refreshToken");
      const accessToken = localStorage.getItem("accessToken");

      if (refreshToken && accessToken) {
        try {
          // Set the initial token while we refresh
          axiosClient.defaults.headers.common = {
            'Authorization': `Bearer ${accessToken}`
          };

          await dispatch(authActions.refreshLogin({ token: refreshToken }));
        } catch (error) {
          logout();
        }
      }
      setIsAppReady(true);
    };

    initializeApp();
  }, []);

  useEffect(() => {
    if (selector?.data) {
      if (selector?.data?.status && selector?.data?.accessToken) {
        axiosClient.defaults.headers.common = {
          'Authorization': 'Bearer ' + selector?.data?.accessToken
        };
        localStorage.setItem("accessToken", selector?.data?.accessToken);
        localStorage.setItem("name", selector?.data?.name);
        localStorage.setItem("email", selector?.data?.email);
        selector?.data?.contactNumber && localStorage.setItem("contactNumber", selector?.data?.contactNumber);
        selector?.data?.profilePic && localStorage.setItem("profilePic", selector?.data?.profilePic);
        login();
      } else if (selector?.data?.status === false) {
        logout();
        if (selector?.data?.message) {
          showToast('error', selector?.data?.message);
        }
        dispatch(authActions.clearMessage());
      }
    }
  }, [selector]);

  if (!isAppReady) {
    return <div className="h-screen w-full flex justify-center items-center text-[#3661eb]"><CircularProgress sx={{ fontSize: 40 }} /> Loading...</div>;
  }

  return (
    <Router basename="/">
      {isLoggedIn ? <PrivateLayout /> : <PublicRouting />}
    </Router>
  );
};