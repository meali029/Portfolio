import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the section in the URL hash, or to the top when there is none.
const ScrollToTop = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }, [pathname, hash, key]);

  return null;
};

export default ScrollToTop;
