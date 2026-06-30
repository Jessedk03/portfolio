import { Navbar } from "./navbar.jsx";
import { useMediaQuery } from "@mantine/hooks";
import { useLocation } from "react-router-dom";
import "./layout.css";

export function Layout({ children }) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const location = useLocation();
  const hideMenu = location.pathname?.startsWith("/honours/personal_leadership");

  return (
    <div className="app-layout">
      {isMobile ? (
        <>
          {/* Mobile Layout: Navbar on top (hidden when applicable) */}
          {!hideMenu && <Navbar />}
          
          {/* Main Content Below */}
          <main className="mobile-content">{children}</main>
        </>
      ) : (
        // Desktop Layout
        <div className="desktop-layout">
          {!hideMenu && (
            <aside className="desktop-navbar">
              <Navbar />
            </aside>
          )}
          
          <main className={`desktop-content ${hideMenu ? 'full-width' : ''}`}>
            {children}
          </main>
        </div>
      )}
    </div>
  );
}
