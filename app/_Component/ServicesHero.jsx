"use client";

import Link from "next/link";

export default function ServicesHero() {
  return (
    <section className="services-hero">
      <div className="services-hero-content">
        <h1>
          Affordable & Trusted <br />
          <span>Home Services</span>
        </h1>

        <p>
          From plumbing and electrical work to deep cleaning and appliance repair —
          we offer high-quality services at transparent and budget-friendly prices.
        </p>

        {/* Pricing Highlights */}
        <div className="price-box">
          <div>
            <h3>Starting at</h3>
            <p>₹199</p>
          </div>
          <div>
            <h3>Top Services</h3>
            <p>₹499 - ₹1499</p>
          </div>
          <div>
            <h3>Full Home Service</h3>
            <p>₹1999+</p>
          </div>
        </div>

        <div className="hero-buttons">
          <Link href="/contact" className="btn primary">
            Book Now
          </Link>
          <Link href="/about" className="btn secondary">
            Learn More
          </Link>
        </div>
      </div>
    </section>
  );
}