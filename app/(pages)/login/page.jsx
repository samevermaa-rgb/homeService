"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./Login.module.css";

export default function LoginPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [status, setStatus] = useState("idle"); // "idle" | "loading" | "success" | "error"
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear error when user starts typing again
    if (status === "error") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed. Please try again.");
      }

      // ✅ Success
      // localStorage.setItem("token", data.token);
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
            <h2 className={styles.successTitle}>Login Successful!</h2>
            <p className={styles.successText}>Redirecting to your dashboard…</p>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} />
            </div>
          </div>
        )}

        {/* Form */}
        <div className={`${styles.formWrapper} ${isSuccess ? styles.formHidden : ""}`}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Sign in to your account to continue.</p>

          {/* ❌ Error Banner */}
          {status === "error" && (
            <div className={styles.errorBanner} role="alert">
              <span className={styles.errorIcon}>⚠</span>
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className={`${styles.input} ${status === "error" ? styles.inputError : ""}`}
                disabled={isLoading}
                required
                autoComplete="email"
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                className={`${styles.input} ${status === "error" ? styles.inputError : ""}`}
                disabled={isLoading}
                required
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className={`${styles.button} ${isLoading ? styles.buttonLoading : ""}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <span className={styles.loaderWrapper}>
                  <span className={styles.spinner} />
                  Signing in…
                </span>
              ) : (
                "Login"
              )}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}