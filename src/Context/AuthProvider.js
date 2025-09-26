import { useContext, createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (token && savedUser) {
      const parsedUser = JSON.parse(savedUser);
      if (!parsedUser._id && parsedUser.id) {
        parsedUser._id = parsedUser.id; 
      }
      setUser(parsedUser);
    }
  }, []);

  const login = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:5000/user/login", {
        email,
        password,
      });

      
      const token = res.data.token;
      const fixedUser = { ...res.data.user };

      
      if (!fixedUser._id && fixedUser.id) {
        fixedUser._id = fixedUser.id;
      }

      
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(fixedUser));

      setUser(fixedUser);

      toast.success("Login successful");
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    toast.success("Logged out successfully");
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ login, logout, user }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => useContext(AuthContext);
