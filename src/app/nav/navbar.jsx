"use client";

import './navbar.css';
import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      if (current > lastScroll.current && current > 120) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastScroll.current = current;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Animation d'entrée au montage
  useEffect(() => {
    gsap.to(
      navRef.current,
      { y: "0%", opacity: 1, duration: 0.5, ease: "power2.out", delay: 0.2 }
    );
  }, []);

  return (
    <nav ref={navRef} className={`navbar ${hidden ? "navbar--hidden" : ""}`}>
      <div className="navbar-left">
        <p className="navbar-logo">STREETWEAR</p>
        <div className={`navbar-links ${menuOpen ? "navbar-links--open" : ""}`}>
          <a className="navbar-link" href="#sneakers-section" onClick={() => setMenuOpen(false)}>Sneakers</a>
          <a className="navbar-link" href="#cta-section" onClick={() => setMenuOpen(false)}>Cart</a>
        </div>
      </div>

      <div className="navbar-right">
        <a className="navbar-cta" href="#shop">Shop now</a>
      </div>
    </nav>
  );
}