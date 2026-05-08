"use client";

import { useState, useEffect } from "react";
import styles from "./blogDetail.module.css";


/* ── MOCK DATA ── */
const blog = {
  id: 1,
  title: "The Future of Web Development: What 2025 Holds",
  excerpt:
    "Explore the emerging trends shaping the web — from AI-native frameworks to edge-first architectures that are redefining how we build for the modern era.",
  category: "Technology",
  author: "Arjun Mehta",
  authorRole: "Senior Engineer & Writer",
  authorBio:
    "Arjun writes about the intersection of developer tooling, performance, and product thinking. He has been building on the web for over a decade and contributes to several open-source projects.",
  authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  date: "Mar 20, 2025",
  readTime: "6 min read",
  coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1400&q=85",
  tags: ["Web Dev", "JavaScript", "AI", "Performance", "Architecture"],
  sections: [
    {
      heading: "The Shift to AI-Native Tooling",
      body: [
        "We are no longer talking about AI as a future feature — it is infrastructure. In 2025, the developer experience has been fundamentally restructured around intelligent completion, semantic search across codebases, and automated refactoring that understands intent rather than just syntax.",
        "Frameworks like Next.js, Remix, and the emerging Svelte ecosystem have begun shipping integrations that treat the LLM as a first-class citizen of the build pipeline. <strong>This is not about autocomplete.</strong> It's about development environments that can reason about your application end-to-end.",
      ],
    },
    {
      heading: null,
      quote: {
        text: "The best interface is no interface — and for developers, that increasingly means code that writes itself when you can articulate what you need.",
        author: "Arjun Mehta",
      },
    },
    {
      heading: "Edge-First Architecture Is No Longer Optional",
      image: {
        src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900&q=80",
        caption: "Data centers at the edge are now table stakes for global web products.",
      },
      body: [
        "The latency problem has been solved, but only for those willing to move their compute closer to the user. Edge runtimes — Cloudflare Workers, Vercel Edge Functions, Fastly Compute — are now mature enough for production workloads that would have required a dedicated origin server just two years ago.",
        "What's changed is not just performance. It's the mental model. When your logic lives at 300+ PoPs globally, you start designing differently. <strong>Cache invalidation, regional data residency, and streamed responses</strong> become central concerns rather than afterthoughts.",
      ],
    },
    {
      heading: "React Server Components Have Won",
      body: [
        "After two years of skepticism, the community has largely converged on React Server Components as the right mental model for building data-driven UIs. The pattern is now stable in Next.js 15 and is being adopted by other meta-frameworks.",
        "The key insight RSC unlocks is zero-bundle-size components that run only on the server, dramatically reducing client JavaScript and improving Time to Interactive. Combine this with Suspense streaming and you have a rendering primitive powerful enough to replace most custom caching solutions.",
        "That said, the learning curve remains steep. The distinction between server and client boundaries is non-obvious, and mistakes are silent. Expect better tooling and linting rules to emerge as the ecosystem matures.",
      ],
    },
    {
      heading: "What This Means for Teams Building Today",
      body: [
        "The pace of change is accelerating, but the fundamentals remain stable. Teams that invest in strong typing, good abstractions, and testable architecture will weather framework churn far better than those chasing every new release.",
        "Pick your bets carefully. Edge deployment is worth learning now. RSC is worth understanding now. But AI tooling is still volatile enough that over-investing in any single vendor is risky.",
        "<strong>The developers who will thrive in 2025 and beyond are not those who know the most tools, but those who understand the principles well enough to evaluate new tools quickly.</strong>",
      ],
    },
  ],
};

const relatedPosts = [
  {
    id: 3,
    title: "Server Components Demystified",
    category: "React",
    author: "Kavya Nair",
    date: "Mar 14, 2025",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80",
  },
  {
    id: 7,
    title: "Edge Computing: Where to Run Your Code in 2025",
    category: "Infrastructure",
    author: "Sneha Joshi",
    date: "Mar 5, 2025",
    readTime: "11 min read",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
  },
  {
    id: 11,
    title: "AI Pair Programming: Prompts That Actually Work",
    category: "AI",
    author: "Kavya Nair",
    date: "Feb 22, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
  },
];

/* ── PAGE COMPONENT ── */
export default function BlogPage({ blog }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* READ PROGRESS BAR */}
      <div
        className={styles.progressBar}
        style={{ width: `${scrollProgress}%` }}
      />

      {/* NAV */}
      <nav className={styles.nav}>
        <div className={styles.pageWrap}>
          <div className={styles.navInner}>
            <a href="/" className={styles.navLogo}>
              Ink<span>&</span>Pixel
            </a>
            <div className={styles.navLinks}>
              <a href="/">Home</a>
              <a href="/blogs">Blog</a>
              <a href="#">Topics</a>
              <a href="#">Authors</a>
              <a href="#">Newsletter</a>
            </div>
          </div>
        </div>
      </nav>

      {/* BACK BAR */}
      <div className={styles.backBar}>
        <div className={styles.pageWrap}>
          <a href="/blogs" className={styles.backLink}>
            <span className={styles.backArrow}>←</span>
            Back to all articles
          </a>
        </div>
      </div>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          {/* Category + Read Time */}
          <div className={styles.heroCatRow}>
            <span className={styles.heroCat}>{blog.category}</span>
            <span className={styles.heroReadTime}>{blog.readTime}</span>
          </div>

          {/* Title */}
          <h1 className={styles.heroTitle}>{blog.title}</h1>

          {/* Excerpt */}
          <p className={styles.heroExcerpt}>{blog.excerpt}</p>

          {/* Author row */}
          <div className={styles.heroBio}>
            <img
              src={blog.authorAvatar}
              alt={blog.author}
              className={styles.heroAvatar}
            />
            <div className={styles.heroAuthorInfo}>
              <span className={styles.heroAuthorName}>{blog.author}</span>
              <span className={styles.heroAuthorMeta}>
                {blog.authorRole} · {blog.date}
              </span>
            </div>
            <div className={styles.heroShare}>
              <button className={styles.shareBtn} title="Share on X">𝕏</button>
              <button className={styles.shareBtn} title="Copy link">⌘</button>
              <button className={styles.shareBtn} title="Share">↗</button>
            </div>
          </div>
        </div>
      </section>

      {/* COVER IMAGE */}
      <div className={styles.coverWrap}>
        <img src={blog.coverImage} alt={blog.title} className={styles.coverImg} />
        <p className={styles.coverCaption}>
          Photo: The evolving landscape of modern web infrastructure.
        </p>
      </div>

      {/* ARTICLE BODY */}
      <article className={styles.article}>
        <div className={styles.contentWrap}>
          {blog.sections.map((section, i) => (
            <div key={i} className={styles.articleSection}>
              {/* Section Heading */}
              {section.heading && (
                <h2 className={styles.sectionHeading}>{section.heading}</h2>
              )}

              {/* Pull Quote */}
              {section.quote && (
                <blockquote className={styles.pullQuote}>
                  <p className={styles.pullQuoteText}>{section.quote.text}</p>
                  <cite className={styles.pullQuoteAuthor}>
                    — {section.quote.author}
                  </cite>
                </blockquote>
              )}

              {/* Inline Image */}
              {section.image && (
                <>
                  <img
                    src={section.image.src}
                    alt={section.image.caption}
                    className={styles.inlineImg}
                  />
                  <p className={styles.imgCaption}>{section.image.caption}</p>
                </>
              )}

              {/* Body Paragraphs */}
              {section.body?.map((para, j) => (
                <p
                  key={j}
                  className={styles.articleText}
                  dangerouslySetInnerHTML={{ __html: para }}
                />
              ))}
            </div>
          ))}

          {/* Divider */}
          <div className={styles.divider}>
            <span className={styles.dividerDot} />
            <span className={styles.dividerDot} />
            <span className={styles.dividerDot} />
          </div>

          {/* Tags */}
          <div className={styles.tagsSection}>
            <span className={styles.tagsLabel}>Tags:</span>
            {blog.tags.map((tag) => (
              <a key={tag} href={`/blogs?tag=${tag}`} className={styles.tag}>
                {tag}
              </a>
            ))}
          </div>

          {/* Author Card */}
          <div className={styles.authorCard}>
            <img
              src={blog.authorAvatar}
              alt={blog.author}
              className={styles.authorCardAvatar}
            />
            <div>
              <div className={styles.authorCardName}>{blog.author}</div>
              <div className={styles.authorCardRole}>{blog.authorRole}</div>
              <p className={styles.authorCardBio}>{blog.authorBio}</p>
            </div>
          </div>
        </div>
      </article>

      {/* RELATED POSTS */}
      <section className={styles.relatedSection}>
        <div className={styles.pageWrap}>
          <div className={styles.relatedHeader}>
            <span className={styles.relatedLabel}>More to Read</span>
            <div className={styles.relatedLine} />
          </div>
          <div className={styles.relatedGrid}>
            {relatedPosts.map((post) => (
              <a key={post.id} href={`/blogs/${post.id}`} className={styles.relatedCard}>
                <div className={styles.relatedImgWrap}>
                  <img src={post.image} alt={post.title} />
                </div>
                <div className={styles.relatedCat}>{post.category}</div>
                <div className={styles.relatedTitle}>{post.title}</div>
                <div className={styles.relatedMeta}>
                  {post.author} · {post.date} · {post.readTime}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p>© 2025 <strong>Ink&Pixel</strong> — All rights reserved.</p>
      </footer>
    </>
  );
}