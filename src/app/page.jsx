"use client";

import { useEffect, useState } from "react";
import CTA from "./components/CTA";
import Home from "./components/Home";
import Renderer from "./components/renderer";
import SneakersSection from "./components/sneakers";
import "./styles.css";
import Footer from "./components/footer";
import Navbar from "./nav/navbar";
import Loading from "./loading";

export default function Landing() {
  const [loaded, setLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(null); // null = pas encore déterminé

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    // sur mobile, pas de modèle à attendre : on ferme direct le loader
    if (isMobile) setLoaded(true);
  }, [isMobile]);

  return (
    <main>
      <Loading ready={loaded} />
      <Navbar />
      <div className="sticky-wrapper">
        {isMobile === false && <Renderer onLoaded={() => setLoaded(true)} />}
      </div>
      <Home />
      <SneakersSection />
      <CTA />
      <Footer />
    </main>
  );
}