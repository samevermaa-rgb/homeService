import styles from "./Enrollment.module.css";
import EnrollmentChart from "./EnrollmentChart";

const enrollmentData = [
  { month: "Jan", enrollments: 120 },
  { month: "Feb", enrollments: 210 },
  { month: "Mar", enrollments: 180 },
  { month: "Apr", enrollments: 250 },
  { month: "May", enrollments: 300 },
  { month: "Jun", enrollments: 270 },
  { month: "Jul", enrollments: 350 },
  { month: "Aug", enrollments: 400 },
  { month: "Sep", enrollments: 380 },
  { month: "Oct", enrollments: 420 },
  { month: "Nov", enrollments: 460 },
  { month: "Dec", enrollments: 500 },
];

export default function EnrollmentPage() {
  const total = enrollmentData.reduce((acc, item) => acc + item.enrollments, 0);

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Monthly Enrollments</h1>
      <p className={styles.subheading}>
        Track your platform growth across the year
      </p>

      {/* Summary Cards */}
      <div className={styles.cards}>
        <div className={styles.card}>
          <h3>Total Enrollments</h3>
          <p>{total}</p>
        </div>

        <div className={styles.card}>
          <h3>Highest Month</h3>
          <p>Dec (500)</p>
        </div>

        <div className={styles.card}>
          <h3>Average / Month</h3>
          <p>{Math.round(total / 12)}</p>
        </div>
      </div>

      {/* Chart */}
      <div className={styles.chartBox}>
        <EnrollmentChart data={enrollmentData} />
      </div>
    </div>
  );
}