// Layout.tsx
import { useEffect, useRef, useState } from "react";
import NotificationPanel from "./components/NotificationPanel";
import Footer from "./components/Footer";
import RouteMeta from "./components/RouteMeta";
import CommandPalette from "./components/sub-components/CommandPalette";
import SoundProvider from "./components/sub-components/SoundProvider";
import MusicProvider from "./components/sub-components/MusicProvider";
import { Route, Routes, useLocation } from "react-router-dom";
import { routeList } from "./Routes";
import "./styles/LayoutStyle.css";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const pageTransition = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
  transition: { duration: 0.2, ease: "easeInOut" },
};

const PageTransitionOverlay = () => {
  return (
    <motion.div
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      exit={{ scaleY: 1 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 40,
        transformOrigin: "top",
        backgroundColor: "var(--color-brand-1400)", // or use a brand color
        zIndex: 9999,
        pointerEvents: "none",
      }}
    />
  );
};

const Layout = () => {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [commandOpen, setCommandOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    contentRef.current?.scrollTo?.({ top: 0 });
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((open) => !open);
      } else if (event.key === "Escape") {
        setCommandOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const transitionProps = shouldReduceMotion
    ? {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
        exit: { opacity: 1 },
        transition: { duration: 0 },
      }
    : pageTransition;

  return (
    <SoundProvider>
      <MusicProvider>
        <div className="layout">
        <RouteMeta />

        <header className="notification-panel">
          <NotificationPanel onOpenCommandPalette={() => setCommandOpen(true)} />
        </header>

        <main className="main-content" ref={contentRef}>
          {!shouldReduceMotion && (
            <PageTransitionOverlay key={`overlay-${location.pathname}`} />
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              {...transitionProps}
              style={{ height: "100%" }}
            >
              <Routes location={location}>
                {routeList.map(({ path, element }) => (
                  <Route key={path} path={path} element={element} />
                ))}
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="footer">
          <Footer />
        </footer>

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
        />
        </div>
      </MusicProvider>
    </SoundProvider>
  );
};

export default Layout;
