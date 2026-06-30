import "../App.css";
import "./navbar.css";
import { Burger, Group, NavLink } from "@mantine/core";
import { Col, Row } from "react-bootstrap";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const data = [
  { label: "Home", href: "/" },
  { label: "About me", href: "/about" },
  { label: "CV", href: "/cv" },
  { label: "Honours", href: "/honours" },
];

export function Navbar() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [opened, { toggle }] = useDisclosure();
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const menuRef = useRef(null);

  useEffect(() => {
    if (opened) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [opened]);

  const handleClick = (index, href) => {
    setActive(index);
    navigate(href);
    if (isMobile) toggle();
  };

  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      const burgerButton = document.querySelector(".mantine-Burger");
      if (burgerButton && !burgerButton.contains(event.target)) {
        toggle();
      }
    }
  };

  return (
    <nav className={`navbar ${isMobile ? 'mobile' : 'desktop'}`}>
      {isMobile ? (
        // Mobile Nav
        <div className="mobile-nav-container">
          <Row className="align-items-center">
            <Col xs={3} className="position-relative">
              <Burger
                className="mantine-burger"
                opened={opened}
                onClick={toggle}
                aria-label="Toggle navigation"
                size="md"
              />

              {opened && (
                <>
                  <div
                    className="overlay"
                    onClick={toggle}
                    aria-hidden="true"
                  />
                  <div
                    ref={menuRef}
                    className="nav-overlay"
                  >
                    {data.map((item, index) => (
                      <NavLink
                        key={item.label}
                        active={index === active}
                        label={item.label}
                        onClick={() => handleClick(index, item.href)}
                        className="nav-link"
                      />
                    ))}
                  </div>
                </>
              )}
            </Col>
            <Col xs={6} className="text-center">
              <NavLink
                className="nav-title"
                label="Portfolio"
                href="/"
                onClick={() => handleClick(0, "/")}
              />
            </Col>
            <Col xs={3} className="text-end">
              {/* Placeholder for future language switcher */}
            </Col>
          </Row>
        </div>
      ) : (
        // Desktop Nav
        <div className="desktop-nav-container">
          <div className="desktop-nav-header">
            <span className="nav-title">Portfolio</span>
          </div>
          <div className="desktop-nav-links">
            {data.map((item, index) => (
              <NavLink
                key={item.label}
                active={index === active}
                label={item.label}
                onClick={() => handleClick(index, item.href)}
                className="nav-link"
              />
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
