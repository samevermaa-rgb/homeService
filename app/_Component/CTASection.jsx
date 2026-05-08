import CommonEnquiryForm from "./CommonEnquiryForm";
import styles from "./CTASection.module.css";

export default function CTASection() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.ctaContent}>
        <h2 className={styles.ctaTitle}>
          Book Your Service Today 🚀
        </h2>
        <p className={styles.ctaSubtitle}>
          Get professional home services at your doorstep. Fill the form below.
        </p>

        <div className={styles.formWrapper}>
          <CommonEnquiryForm />
        </div>
      </div>
    </section>
  );
}