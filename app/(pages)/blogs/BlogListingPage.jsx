"use client";

import { useState } from "react";
import styles from "./blogs.module.css";
// import { blogs } from "../../../data/blogs";
const ITEMS_PER_PAGE = 6;

export default function BlogListingPage({blogs}) {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...Array.from(new Set(blogs.map((b) => b.category)))];

  const featured = blogs.filter((b) => b.featured);
  const regular = blogs.filter((b) => !b.featured);

  const filtered =
    activeCategory === "All"
      ? regular
      : regular.filter((b) => b.category === activeCategory);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <>
      {/* NAV */}
      <nav className={styles.nav}>
        <div className={styles.pageWrap}>
          <div className={styles.navInner}>
            <a href="/" className={styles.navLogo}>
              Ink<span>&</span>Pixel
            </a>
            <div className={styles.navLinks}>
              <a href="/">Home</a>
              <a href="/blogs" className="active">Blog</a>
              <a href="#">Topics</a>
              <a href="#">Authors</a>
              <a href="#">Newsletter</a>
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.pageWrap}>
          <div className={styles.heroEyebrow}>The Publication</div>
          <h1 className={styles.heroTitle}>
            Ideas worth<br /><em>reading.</em>
          </h1>
          <p className={styles.heroDesc}>
            Deep dives, practical guides, and fresh perspectives on design,
            engineering, and the craft of building for the web.
          </p>
          <div className={styles.heroMeta}>
            <span><strong>20+</strong>Articles</span>
            <span><strong>8</strong>Topics</span>
            <span><strong>6</strong>Authors</span>
          </div>
        </div>
      </section>

      <div className={styles.pageWrap}>

        {/* FEATURED */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>Featured Stories</span>
          <div className={styles.sectionLine} />
        </div>

        <div className={styles.featuredGrid}>
          {featured.map((post) => (
            <a key={post.id} href={`/blogs/${post.id}`} className={styles.featCard}>
              <img src={post.image} alt={post.title} />
              <div className={styles.featOverlay}>
                <span className={styles.featCat}>{post.category}</span>
                <div className={styles.featTitle}>{post.title}</div>
                <div className={styles.featMeta}>
                  <span>{post.author}</span>
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* FILTER */}
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>All Articles</span>
          <div className={styles.sectionLine} />
        </div>

        <div className={styles.filterRow}>
          <span className={styles.filterLabel}>Filter:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.pill} ${activeCategory === cat ? styles.pillActive : ""}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* BLOG GRID */}
        <div className={styles.blogGrid}>
          {paginated.map((post) => (
            <a key={post.id} href={`/blogs/${post.id}`} className={styles.blogCard}>
              <div className={styles.cardImgWrap}>
                <img src={post.image} alt={post.title} />
              </div>
              <div className={styles.cardCat}>{post.category}</div>
              <div className={styles.cardTitle}>{post.title}</div>
              <p className={styles.cardExcerpt}>{post.excerpt}</p>
              <div className={styles.cardFooter}>
                <span className={styles.cardAuthor}>{post.author}</span>
                <span>
                  {post.date} &middot;{" "}
                  <span className={styles.cardRead}>{post.readTime}</span>
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              className={`${styles.pagBtn} ${styles.pagArrow}`}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              ←
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                className={`${styles.pagBtn} ${currentPage === n ? styles.pagBtnActive : ""}`}
                onClick={() => setCurrentPage(n)}
              >
                {n}
              </button>
            ))}
            <button
              className={`${styles.pagBtn} ${styles.pagArrow}`}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              →
            </button>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p>© 2025 <strong>Ink&Pixel</strong> — All rights reserved.</p>
      </footer>
    </>
  );
}