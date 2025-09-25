import AppRoutes from "./routes";
import { BrowserRouter } from "react-router-dom";
import ScrollToTop from "./components/common/ScrollToTop";
import { AnimatePresence } from "framer-motion";

import { useEffect, useState } from "react";
import { useUser } from "./hooks/useUser";
import GlobalLoader from "./components/common/GlobalLoader";

function App() {
  const { user, loading, checked } = useUser();
  const [showLoader, setShowLoader] = useState(true);
  const [minDurationPassed, setMinDurationPassed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinDurationPassed(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading && checked && minDurationPassed) {
      setShowLoader(false);
    }
  }, [loading, checked, minDurationPassed]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <AnimatePresence>
        {showLoader && <GlobalLoader key="global-loader" />}
      </AnimatePresence>
      {!showLoader && <AppRoutes user={user} />}
    </BrowserRouter>
  );
}

export default App;
