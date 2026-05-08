import styles from "./Dashboard.module.css";
import { getDashboardStats } from "../../../service/dashboardstats";

export default async function DashboardPage() {
  const dashboardStats = await getDashboardStats();

  const stats = [
    { title: "Total Users", value: dashboardStats.data.totalUsers },
    { title: "Courses", value: dashboardStats.data.courses },
    { title: "Enrollments", value: dashboardStats.data.enrollments },
    { title: "Revenue", value: dashboardStats.data.revenue },
  ];

  const activities = [
    "New user registered",
    "Sameer enrolled in Full Stack Development",
    "Payment received from Rahul",
    "New blog added to website",
  ];

  return (
    <>
      <div className={styles.header}>
        <h1 className={styles.heading}>Dashboard</h1>
        <p className={styles.subheading}>Welcome back, Admin 👋</p>
      </div>

      {/* Stats Cards */}
      <div className={styles.cardGrid}>
        {stats.map((item, index) => (
          <div key={index} className={styles.card}>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardValue}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Recent Activity</h2>
        <div className={styles.activityBox}>
          {activities.map((activity, index) => (
            <div key={index} className={styles.activityItem}>
              {activity}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}