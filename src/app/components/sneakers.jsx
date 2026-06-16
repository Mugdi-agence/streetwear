"use client"
import gsap from "gsap";
import { useEffect, useRef } from "react";

const cards = [
  {
    id: 1,
    eyebrow: "LIMITED COLLAB",
    badge: "NIKE",
    title: "AIR\nESSENTIAL",
    tag: "URBAN\nLEGEND",
    meta: "DROP 001",
    description:
      "An iconic silhouette revisited with premium leather, reflective laces, and street-ready outsole. Designed for collectors, worn by creators—where hype meets heritage.",
    number: "01",
  },
  {
    id: 2,
    eyebrow: "EXCLUSIVE RELEASE",
    badge: "ADIDAS",
    title: "BOOST\nCULTURE",
    tag: "CITY\nSOUL",
    meta: "DROP 002",
    description:
      "Responsive Boost midsole wrapped in bold graphics, mesh overlays, and a label tag for instant street status. From sneakerheads to skaters—the pulse of tomorrow.",
    number: "02",
  },
  {
    id: 3,
    eyebrow: "ART MEETS STYLE",
    badge: "NEW ERA",
    title: "PALETTE\nRUNNER",
    tag: "ARTIST\nSERIES",
    meta: "DROP 003",
    description:
      "Hand-painted colorways, deconstructed canvas, and hidden messages in every pair. Limited run: stand out, make a statement, own the block.",
    number: "03",
  },
];
  
  export default function SneakersSection() {
    const cardRef = useRef();

    return (
      <section className="sneakers-section" id="sneakers-section">
        <div className="left">
          <div className="section-title">
            <h1>ICONIC SNEAKERS</h1>
       
          </div>
        </div>
  
        <div className="right">
          {cards.map((card) => (
            <article key={card.id} className="card" ref={cardRef}>
  
              <div className="card-heading">
                <p className="card-eyebrow">{card.eyebrow}</p>
                <span className="card-badge">{card.badge}</span>
              </div>
  
              {/* Display title */}
              <h3 className="card-title">{card.title}</h3>
  
              <hr className="card-divider" />
  
              {/* Middle row */}
              <div className="card-middle">
                <p className="card-tag">{card.tag}</p>
                <span className="card-meta">{card.meta}</span>
              </div>
  
              {/* Body */}
              <p className="card-description">{card.description}</p>
  
              {/* Ghost number */}
              <span className="card-number" aria-hidden="true">{card.number}</span>
  
            </article>
          ))}
        </div>
      </section>
    );
  }