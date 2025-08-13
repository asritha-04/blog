import React, {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

// ✅ 1. Check BASE_URL is defined and fallback
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL || "http://localhost:5000";

// ✅ 2. Create context
const AppContext = createContext();

// ✅ 3. Provider Component
export const AppProvider = ({ children }) => {
  const navigate = useNavigate();

  const [token, setToken] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [input, setInput] = useState("");

  // ✅ 4. Blog fetch function
  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get("/api/blog/all");
      if (data.success) {
        setBlogs(data.blogs);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || "Failed to fetch blogs.");
    }
  };

  // ✅ 5. Initial setup
  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    if (storedToken) {
      setToken(storedToken);
      axios.defaults.headers.common["Authorization"] = storedToken;
    }

    fetchBlogs();
  }, []);

  // ✅ 6. Context value
  const value = {
    axios,
    navigate,
    token,
    blogs,
    input,
    setToken,
    setBlogs,
    setInput,
    fetchBlogs,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

// ✅ 7. Hook to use context
export const useAppContext = () => useContext(AppContext);
