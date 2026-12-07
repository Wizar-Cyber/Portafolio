import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { BrowserRouter } from "react-router-dom";

import { LanguageProvider } from "./i18n/LanguageContext";
import { About, AIStack, Certifications, Contact, Education, Experience, Hero, Languages, Navbar, Tech, Works } from "./components";

const StarsCanvas = lazy(() =>
  import("./components/canvas").then((module) => ({ default: module.StarsCanvas }))
);

const DeferredStarsCanvas = () => {
  const containerRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsNearViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      {isNearViewport && (
        <Suspense fallback={null}>
          <StarsCanvas />
        </Suspense>
      )}
    </div>
  );
};

const App = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <LanguageProvider>
        <div className="flow-noise relative min-h-screen bg-flow-bg text-flow-text">
          <div
            className="pointer-events-none fixed inset-0 z-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(240,165,0,0.045) 0%, transparent 100%)",
            }}
          />
          <Navbar
            isDark={theme === "dark"}
            onToggleTheme={() =>
              setTheme((prev) => (prev === "dark" ? "light" : "dark"))
            }
          />
          <main className="relative z-10">
            <Hero />
            <About />
            <Experience />
            <Tech />
            <AIStack />
            <Works />
            <Education />
            <Certifications />
            <Languages />
            <div className="relative z-0">
              <Contact />
              <DeferredStarsCanvas />
            </div>
          </main>
        </div>
      </LanguageProvider>
    </BrowserRouter>
  );
};

export default App;
