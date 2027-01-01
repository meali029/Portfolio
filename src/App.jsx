import { Routes, Route } from "react-router-dom";
import { LazyMotion, domAnimation } from "framer-motion";
import "./App.css";
import { DarkModeProvider } from "./context/DarkModeProvider";
import Layout from "./components/Layout/Layout";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";
import Home from "./pages/Home";
import AllProjects from "./pages/AllProjects";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";

const App = () => {
  return (
    <DarkModeProvider>
      {/* Loads only the framer-motion features the site uses (<m.div>) */}
      <LazyMotion features={domAnimation} strict>
        <Layout>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<AllProjects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </LazyMotion>
    </DarkModeProvider>
  );
};

export default App;
