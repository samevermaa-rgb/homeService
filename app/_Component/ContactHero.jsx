"use client";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-content">
        <h1>
          Get in <span>Touch</span>
        </h1>

        <p>
          Have questions or need a service? Contact us anytime — our team is ready
          to help you with fast and reliable home services.
        </p>

        {/* Contact Highlights */}
        <div className="contact-info">
          <div>
            <h3>📞 Call Us</h3>
            <p>+91 9876543210</p>
          </div>

          <div>
            <h3>📧 Email</h3>
            <p>support@homefix.com</p>
          </div>

          <div>
            <h3>📍 Location</h3>
            <p>India</p>
          </div>
        </div>
      </div>
    </section>
  );
}