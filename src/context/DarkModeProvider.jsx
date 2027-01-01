import { useEffect, useState } from "react";
import { DarkModeContext } from "./DarkModeContext";

const STORAGE_KEY = "theme";

// localStorage can throw (e.g. when storage is blocked), so fall back to dark.
const getInitialDarkMode = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "light";
  } catch {
    return true;
  }
};

export const DarkModeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    try {
      localStorage.setItem(STORAGE_KEY, darkMode ? "dark" : "light");
    } catch {
      // The theme still works for this visit, it just isn't remembered.
    }
  }, [darkMode]);

  return (
    <DarkModeContext.Provider value={{ darkMode, setDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};
