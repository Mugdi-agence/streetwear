export default function CTA() {
    return (
      <section className="cta-section" id="cta-section">

        <div className="calc">
          <span className="calc-cross">+</span>
          <span className="calc-barcode">
            Made by Mugdi
          </span>
          <span className="calc-label">REF — 2025 / 001</span>
          <span className="calc-cross calc-cross--br">+</span>
        </div>
  
        <article className="cta-card">
  
          {/* Gauche — placeholder objet 3D */}
          <div className="left">
            <div className="cta-picture">
            </div>
          </div>
  
          <div className="right">
  
            <div className="top">
              <span className="cta-eyebrow">NEW DROP — SS 2025</span>
              <span className="cta-badge">IN STOCK</span>
            </div>
  
            <h2 className="cta-title">STREET<br />REACTOR</h2>

            <hr className="cta-divider"/>
  
            <p className="cta-description">
              Inspired by streetwear culture: premium mesh textures, reflective details, and urban-driven energy. Designed to capture the spirit of iconic sneakers—for those who live the movement and turn the street into a statement.
            </p>
       

  
            <div className="cta-price-row">
              <span className="cta-price">$49</span>
              <span className="cta-price-sub">one-time · no subscription</span>
            </div>
  
            <div className="cta-actions">
              <button className="cta-btn cta-btn--primary">
                <span>BUY NOW</span>
              </button>
              <button className="cta-btn cta-btn--ghost">
                <span>PREVIEW</span>
              </button>
            </div>
  
            <p className="cta-fine">
              Instant download · Includes docs & examples
            </p>
  
          </div>
        </article>
  
      </section>
    );
  }