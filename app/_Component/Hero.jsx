"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Reliable Home Services <br />
          <span>At Your Doorstep</span>
        </h1>

        <p>
          Book trusted professionals for cleaning, plumbing, electrical,
          and more — anytime, anywhere.
        </p>

        <div className="hero-buttons">
          <Link href="/services" className="btn primary">
            Book a Service
          </Link>
          <Link href="/contact" className="btn secondary">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}