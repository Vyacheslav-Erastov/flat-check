import { useContext, createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api_inst } from "@api/main";
import { verifyOtp } from "@api/users";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();
  // const signinAction = async (data) => {
  //   const response = await signinUser(data);
  //   if (response.status >= 400) return;
  //   const res = response.data;
  //   if (res) {
  //     setToken(res.access_token);
  //     localStorage.setItem("token", res.access_token);
  //     api_inst.defaults.headers.Authorization = `Bearer ${res.access_token}`;
  //     navigate("/");
  //     return;
  //   }
  // };

  const verifyOtpAction = async (data) => {
    const response = await verifyOtp(data);
    if (response.status >= 400) return;
    const res = response.data;
    if (res) {
      setToken(res.access_token);
      localStorage.setItem("token", res.access_token);
      api_inst.defaults.headers.Authorization = `Bearer ${res.access_token}`;
      navigate("/");
      return;
    }
  };

  const logOut = () => {
    setToken(null);
    localStorage.removeItem("token");
    api_inst.defaults.headers.Authorization = `Bearer ${null}`;
    navigate("/signin");
  };

  return (
    <AuthContext.Provider value={{ token, logOut, verifyOtpAction }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
