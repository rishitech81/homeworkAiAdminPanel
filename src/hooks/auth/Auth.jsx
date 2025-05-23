// AuthContext.js
import { createContext, useContext, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { authSelector } from '../../redux/selectors/auth/authSelector';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const selector=useSelector(authSelector)
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  const login = () => {
    localStorage.setItem("isLoggedIn", "true");
    if(selector?.data && selector?.data?.status && selector?.data?.accessToken){
      localStorage.setItem("accessToken", selector?.data?.accessToken);
      localStorage.setItem("refreshToken",selector?.data?.refreshToken);
    }
   
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("accessToken")
    localStorage.removeItem("refreshToken")
    setIsLoggedIn(false);
  };

  const getAuthData = () => {
    return selector?.data;
  };

  useEffect(() => {
    const handleStorageChange = () => {
      // if(selector?.data?.accessToken){
        setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
      // }
     
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout,getAuthData }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);