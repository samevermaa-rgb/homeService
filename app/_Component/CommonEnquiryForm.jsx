"use client";

import { useState } from "react";
import styles from "./CommonEnquiryForm.module.css";

// ─── Constants ───────────────────────────────────────────────
const CONFETTI_COLORS = ["#10b981", "#6366f1", "#f59e0b", "#ec4899", "#38bdf8"];

// ─── Confetti Dots (shown on success) ────────────────────────
function ConfettiDots() {
  const dots = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    size: Math.random() * 8 + 6,
    tx: (Math.random() - 0.5) * 160,
    ty: -(Math.random() * 120 + 40),
    left: Math.random() * 100,
    delay: Math.random() * 0.4,
  }));

  return (
    <>
      {dots.map((d) => (
        <span
          key={d.id}
          className={styles.confettiDot}
          style={{
            width: d.size,
            height: d.size,
            background: d.color,
            left: `${d.left}%`,
            top: "50%",
            "--tx": `${d.tx}px`,
            "--ty": `${d.ty}px`,
            animationDelay: `${d.delay}s`,
          }}
        />
      ))}
    </>
  );
}

// ─── Modal ────────────────────────────────────────────────────
function Modal({ type, onClose }) {
  const isSuccess = type === "success";

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

        {/* Confetti only on success */}
        {isSuccess && <ConfettiDots />}

        {/* Icon */}
        <div
          className={`${styles.iconCircle} ${
            isSuccess ? styles.iconCircleSuccess : styles.iconCircleError
          }`}
        >
          {isSuccess ? "✓" : "✕"}
        </div>

        {/* Title */}
        <h3
          className={`${styles.modalTitle} ${
            isSuccess ? styles.modalTitleSuccess : styles.modalTitleError
          }`}
        >
          {isSuccess ? "Enquiry Submitted!" : "Submission Failed"}
        </h3>

        {/* Message */}
        <p className={styles.modalMsg}>
          {isSuccess
            ? "We've received your request and will get back to you within 24 hours. Our team is on it!"
            : "Something went wrong while submitting your enquiry. Please check your details and try again."}
        </p>

        {/* CTA Button */}
        <button
          className={`${styles.modalBtn} ${
            isSuccess ? styles.modalBtnSuccess : styles.modalBtnError
          }`}
          onClick={onClose}
        >
          {isSuccess ? "Awesome, Got it!" : "Try Again"}
        </button>
      </div>
    </div>
  );
}

// ─── Main Form ────────────────────────────────────────────────
export default function CommonEnquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [modal, setModal] = useState(null); // null | "success" | "error"
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulated async submission — replace with your real API call
      await new Promise((res, rej) => {
        setTimeout(() => {
          Math.random() > 0.25 ? res() : rej(new Error("Network error"));
        }, 1200);
      });

      setModal("success");
      setFormData({ name: "", phone: "", service: "", message: "" });
    } catch {
      setModal("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Modal (success or error) */}
      {modal && <Modal type={modal} onClose={() => setModal(null)} />}

      {/* Form Card */}
      <div className={styles.formWrapper}>
        <h2 className={styles.heading}>Book a Service</h2>
        <p className={styles.subheading}>We'll get back to you within 24 hours</p>

        <form onSubmit={handleSubmit} className={styles.enquiryForm}>
          <input
            className={styles.input}
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            className={styles.input}
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <select
            className={styles.select}
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option value="">Select Service</option>
            <option>Plumbing</option>
            <option>Electrical</option>
            <option>Cleaning</option>
            <option>Appliance Repair</option>
          </select>

          <textarea
            className={styles.textarea}
            name="message"
            placeholder="Describe your issue..."
            value={formData.message}
            onChange={handleChange}
            rows="4"
          />

          <button type="submit" className={styles.button} disabled={loading}>
            {loading ? "Submitting…" : "Submit Enquiry"}
          </button>
        </form>
      </div>
    </>
  );
}