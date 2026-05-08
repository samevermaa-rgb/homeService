import styles from "./Revenue.module.css";
import RevenueChart from "./RevenueChart";

const revenueData = [
  { month: "Jan", revenue: 15000 },
  { month: "Feb", revenue: 22000 },
  { month: "Mar", revenue: 18000 },
  { month: "Apr", revenue: 26000 },
  { month: "May", revenue: 30000 },
  { month: "Jun", revenue: 28000 },
  { month: "Jul", revenue: 35000 },
  { month: "Aug", revenue: 42000 },
  { month: "Sep", revenue: 39000 },
  { month: "Oct", revenue: 45000 },
  { month: "Nov", revenue: 48000 },
  { month: "Dec", revenue: 52000 },
];

export default function RevenuePage() {
  const totalRevenue = revenueData.reduce(
    (acc, item) => acc + item.revenue,
    0
  );

  const maxMonth = revenueData.reduce((prev, current) =>
    prev.revenue > current.revenue ? prev : current
  );

  const avgRevenue = Math.round(totalRevenue / revenueData.length);

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Monthly Revenue</h1>
      <p className={styles.subheading}>
        Track revenue performance across all courses
      </p>

      {/* Summary Cards */}
      <div className={styles.cards}>
        <div className={styles.card}>
          <h3>Total Revenue</h3>
          <p>₹{totalRevenue.toLocaleString()}</p>
        </div>

        <div className={styles.card}>
          <h3>Highest Month</h3>
          <p>
            {maxMonth.month} (₹{maxMonth.revenue.toLocaleString()})
          </p>
        </div>

        <div className={styles.card}>
          <h3>Average / Month</h3>
          <p>₹{avgRevenue.toLocaleString()}</p>
        </div>
      </div>

      {/* Chart */}
      <div className={styles.chartBox}>
        <RevenueChart data={revenueData} />
      </div>
    </div>
  );
}