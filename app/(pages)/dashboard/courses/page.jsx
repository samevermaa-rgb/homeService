import styles from "./Courses.module.css";

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    description: "Learn MERN stack with real-world projects.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  },
  {
    id: 2,
    title: "Data Analytics",
    description: "Master Excel, SQL, Power BI & Python.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
  },
  {
    id: 3,
    title: "UI/UX Design",
    description: "Design modern interfaces with Figma.",
    image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e",
  },
  {
    id: 4,
    title: "Digital Marketing",
    description: "SEO, Ads & Social Media growth strategies.",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312",
  },
];

export default function CoursesPage() {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Explore Our Courses</h1>
      <p className={styles.subheading}>
        Upgrade your skills with industry-relevant courses.
      </p>

      <div className={styles.grid}>
        {courses.map((course) => (
          <div key={course.id} className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={`${course.image}?auto=format&fit=crop&w=800&q=80`} alt={course.title} />
            </div>

            <div className={styles.content}>
              <h3>{course.title}</h3>
              <p>{course.description}</p>

              <button className={styles.btn}>View Details</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}