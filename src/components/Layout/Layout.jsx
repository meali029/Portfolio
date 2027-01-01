import Navbar from "../Navbar/Navbar";
import { useDarkMode } from "../../context/DarkModeContext";

const Layout = ({ children }) => {
  const { darkMode, setDarkMode } = useDarkMode();

  return (
    <div className={`min-h-screen transition-colors duration-500 ${darkMode ? "bg-black" : "bg-white"}`}>
      <header>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      </header>
      {children}
    </div>
  );
};

export default Layout;

