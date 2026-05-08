import styles from "./DashboardLayout.module.css";
import Sidebar from "../../_Component/Sidebar/Sidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className={styles.dashboard}>
      <Sidebar />
      <main className={styles.main}>
        {children}
      </main>
    </div>
  );
}