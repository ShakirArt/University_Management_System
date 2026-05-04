import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (email, password) => {
    // FAKE LOGIN (replace later with Django API)
    if (email === "admin@gmail.com") {
      setUser({ role: "admin" });
      return "admin";
    } else if (email === "teacher@gmail.com") {
      setUser({ role: "teacher" });
      return "teacher";
    } else if (email === "student@gmail.com") {
      setUser({ role: "student" });
      return "student";
    } else {
      return null;
    }
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);