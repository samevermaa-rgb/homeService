"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./Register.module.css";

export default function RegisterPage() {
  const router = useRouter();

  // ─── State — mirrors Mongoose schema fields (+ confirmPassword for UI only) ──
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  // ─── Handlers ─────────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear this field's error as the user corrects it
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
    // Clear global error banner on any edit
    if (status === "error") setStatus("idle");
  };

  // ─── Client-side Validation (mirrors schema constraints) ──────────────────
  const validate = () => {
    const errors = {};

    // fullName — required, trim
    if (!formData.fullName.trim()) {
      errors.fullName = "Full name is required.";
    }

    // email — required, valid format
    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Enter a valid email address.";
    }

    // phone — required, basic format check
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required.";
    } else if (!/^\+?[0-9\s\-()]{7,15}$/.test(formData.phone.trim())) {
      errors.phone = "Enter a valid phone number.";
    }

    // password — required, minlength: 6 (matches schema)
    if (!formData.password) {
      errors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters.";
    }

    // confirmPassword — UI only, not sent to backend
    if (!formData.confirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    return errors;
  };

  // ─── Submit ───────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1️⃣ Client-side validation — stop here if there are errors
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setStatus("loading");
    setErrorMessage("");
    setFieldErrors({});

    // 2️⃣ Build payload — exact field names from Mongoose schema
    //    confirmPassword is intentionally excluded (backend doesn't need it)
    //    role & status have schema defaults — no need to send them
    const payload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      password: formData.password,
      confirmPassword: formData.confirmPassword, // included for client-side validation only, backend will ignore it
    };

    try {
      const response = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        // Use server's error message (e.g. "Email already exists")
        throw new Error(data.message || "Registration failed. Please try again.");
      }

      // ✅ Success
      // localStorage.setItem("token", data.token); // uncomment if server returns a token
      setStatus("success");

      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        router.push("/dashboard");
      }, 2000);

    } catch (error) {
      setStatus("error");
      setErrorMessage(error.message || "Something went wrong. Please try again.");
    }
  };

  const isLoading = status === "loading";
  const isSuccess = status === "success";

  // ─── UI ───────────────────────────────────────────────────────────────────
  return (
    <div className={styles.container}>
      <div className={`${styles.card} ${isSuccess ? styles.cardSuccess : ""}`}>

        {/* ✅ Success Overlay */}
        {isSuccess && (
          <div className={styles.successOverlay}>
            <div className={styles.successIcon}>
              <svg viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="26" cy="26" r="25" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M14 26l8 8 16-16"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className={styles.successTitle}>Account Created!</h2>
            <p className={styles.successText}>Redirecting you to your dashboard…</p>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} />
            </div>
          </div>
        )}

        {/* ─── Form ─────────────────────────────────────────────────────── */}
        <div className={`${styles.formWrapper} ${isSuccess ? styles.formHidden : ""}`}>
          <h1 className={styles.title}>Create Account</h1>
          <p className={styles.subtitle}>Sign up to get started today.</p>

          {/* ❌ Global Error Banner — server errors */}
          {status === "error" && (
            <div className={styles.errorBanner} role="alert">
              <span className={styles.errorIcon}>⚠</span>
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form} noValidate>

            {/* fullName — schema: fullName, required, trim */}
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                type="text"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                className={`${styles.input} ${fieldErrors.fullName ? styles.inputError : ""}`}
                disabled={isLoading}
                autoComplete="name"
              />
              {fieldErrors.fullName && (
                <span className={styles.fieldError}>{fieldErrors.fullName}</span>
              )}
            </div>

            {/* email — schema: email, required, unique, lowercase */}
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className={`${styles.input} ${fieldErrors.email ? styles.inputError : ""}`}
                disabled={isLoading}
                autoComplete="email"
              />
              {fieldErrors.email && (
                <span className={styles.fieldError}>{fieldErrors.email}</span>
              )}
            </div>

            {/* phone — schema: phone, required, trim */}
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                type="tel"
                name="phone"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
                className={`${styles.input} ${fieldErrors.phone ? styles.inputError : ""}`}
                disabled={isLoading}
                autoComplete="tel"
              />
              {fieldErrors.phone && (
                <span className={styles.fieldError}>{fieldErrors.phone}</span>
              )}
            </div>

            {/* password — schema: password, required, minlength: 6 */}
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Min. 6 characters"
                value={formData.password}
                onChange={handleChange}
                className={`${styles.input} ${fieldErrors.password ? styles.inputError : ""}`}
                disabled={isLoading}
                autoComplete="new-password"
              />
              {fieldErrors.password && (
                <span className={styles.fieldError}>{fieldErrors.password}</span>
              )}
            </div>

            {/* confirmPassword — UI only, NOT sent to backend */}
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                name="confirmPassword"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`${styles.input} ${fieldErrors.confirmPassword ? styles.inputError : ""}`}
                disabled={isLoading}
                autoComplete="new-password"
              />
              {fieldErrors.confirmPassword && (
                <span className={styles.fieldError}>{fieldErrors.confirmPassword}</span>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={`${styles.button} ${isLoading ? styles.buttonLoading : ""}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className={styles.loaderWrapper}>
                  <span className={styles.spinner} />
                  Creating account…
                </span>
              ) : (
                "Create Account"
              )}
            </button>

          </form>

          <p className={styles.loginLink}>
            Already have an account?{" "}
            <a href="/login" className={styles.link}>Sign in</a>
          </p>
        </div>

      </div>
    </div>
  );
}