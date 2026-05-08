import Link from "next/link";
import styles from "./Sidebar.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.logo}>MyDashboard</h2>
      <nav className={styles.nav}>
        <Link href="/dashboard" className={styles.navItem}>Home</Link>
        <Link href="/dashboard/users" className={styles.navItem}>Users</Link>
        <Link href="/dashboard/courses" className={styles.navItem}>Courses</Link>
        <Link href="/dashboard/enrollments" className={styles.navItem}>Enrollments</Link>
        <Link href="/dashboard/settings" className={styles.navItem}>Settings</Link>
      </nav>
    </aside>
  );
}