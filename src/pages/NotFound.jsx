import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useDarkMode } from "../context/DarkModeContext";

const NotFound = () => {
  const { darkMode } = useDarkMode();

  return (
    <main
      className={`min-h-screen pt-24 pb-16 px-6 md:px-24 transition-colors duration-500 ${
        darkMode ? "bg-black text-white" : "bg-white text-zinc-900"
      }`}
    >
      <div className="max-w-4xl mx-auto text-center py-20">
        <p className="text-7xl font-extrabold mb-4">404</p>
        <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
        <p className={`text-lg mb-8 ${darkMode ? "text-zinc-400" : "text-zinc-600"}`}>
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
            darkMode
              ? "bg-white text-black hover:bg-zinc-200"
              : "bg-black text-white hover:bg-zinc-800"
          }`}
        >
          <ArrowLeft size={20} />
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
