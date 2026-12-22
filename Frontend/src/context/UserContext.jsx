import { createContext, useContext, useEffect, useState } from "react";
const UserContext = createContext();
import api from "../api/api";

const UserContextProvider = ({ children }) => {
  const [user, setuser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (data) => {
    try {
      const { email, password } = data;
      const response = await api.post("/auth/login", { email, password });
      setuser(response.data.data);
      return response.data;
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const register = async (data) => {
    try {
      const { name, email, password } = data;
      const response = await api.post("/auth/register", {
        name,
        email,
        password,
      });
      return response.data;
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const getMe = async () => {
    try {
      setLoading(true);
      const response = await api.get("/auth/me");
      if (response.data.success) {
        setuser(response.data.data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      const response = await api.post("/auth/logout");
      console.log(response.data);
      setuser(null);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getMe();
  }, []);

  return (
    <UserContext.Provider value={{ user, setuser, login, register, logout,loading }}>
      {children}
    </UserContext.Provider>
  );
};

const useUser = () => {
  const contextData = useContext(UserContext);
  return contextData;
};
export { UserContextProvider, useUser };
