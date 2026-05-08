"use client"
import { useState, useEffect, useRef } from "react";
import { deleteBlog } from "@/service/blog";
/* ─────────────────────────────────────────
   SHARED DATA & HELPERS
───────────────────────────────────────── */
const CATEGORIES = ["Technology", "Lifestyle", "Development", "Design", "Other"];

const INITIAL_POSTS = [
  {
    id: 1,
    title: "The Art of Readable Code",
    excerpt: "Exploring why clarity in code is more important than cleverness, and what practices actually make a difference.",
    content: `Writing code that others can read — or that you can read six months later — is one of the most underrated skills in software development. Cleverness is tempting; clarity is rare.\n\nGood naming, small functions, and honest comments go further than any architecture pattern. Code is read far more often than it is written, yet most developers optimise for writing speed.\n\nStart with the reader in mind. Name variables after what they represent, not what they are. A boolean called "flag" tells you nothing; "isUserAuthenticated" tells you everything you need.`,
    category: "Development",
    status: "Published",
    author: "A. Kapoor",
    date: "2026-04-28",
    reads: 2341,
  },
  {
    id: 2,
    title: "Design Systems at Scale",
    excerpt: "How mature product teams build and maintain a shared visual language that actually survives contact with reality.",
    content: `A design system is not a component library. That distinction matters more than most teams realise until their library is 200 components large and still inconsistent.\n\nA real design system is a set of decisions about how a product should look and feel — and a process that keeps those decisions alive as the product evolves. The components are just the codification of those decisions.\n\nStart with tokens: colour, spacing, typography, motion. Everything else flows from there.`,
    category: "Design",
    status: "Published",
    author: "R. Sharma",
    date: "2026-04-15",
    reads: 1876,
  },
  {
    id: 3,
    title: "Why Solitude Sharpens Thought",
    excerpt: "A quiet argument for protecting time alone — even when (especially when) your calendar fights back.",
    content: `The best ideas rarely arrive in meetings. They arrive in the shower, on walks, in that suspended moment just before sleep. Solitude is not idle time; it is the time when your mind processes, connects, and synthesises.\n\nCalendars have become adversarial. Every empty slot is an invitation to fill it. But unscheduled time is where strategic thinking lives.\n\nProtect it deliberately, or it will not survive.`,
    category: "Lifestyle",
    status: "Published",
    author: "P. Mehta",
    date: "2026-04-02",
    reads: 3102,
  },
  {
    id: 4,
    title: "React Server Components Demystified",
    excerpt: "Cutting through the confusion around RSC: what they actually are, what problem they solve, and when to use them.",
    content: `React Server Components have generated more confusion per line of documentation than almost any feature in recent memory. Most of that confusion stems from the fact that they solve a problem developers thought was already solved.\n\nThe problem: shipping too much JavaScript to the browser. The solution: run components on the server and send only the output — no hydration required.\n\nRSC are not a replacement for client components. They are a complement.`,
    category: "Technology",
    status: "Published",
    author: "A. Kapoor",
    date: "2026-03-19",
    reads: 4450,
  },
  {
    id: 5,
    title: "Typography: The Silent Voice",
    excerpt: "How type choices communicate personality and hierarchy before a single word is consciously read.",
    content: `Before a reader processes a single word, typography has already spoken. Weight, size, leading, tracking, and typeface choice combine into a voice that either supports or undermines the content.\n\nSerifs suggest tradition, authority, long-form reading. Sans-serifs imply modernity, clarity, efficiency. Neither is better; both are tools.\n\nThe most common mistake is treating typography as decoration rather than communication.`,
    category: "Design",
    status: "Draft",
    author: "R. Sharma",
    date: "2026-05-01",
    reads: 0,
  },
  {
    id: 6,
    title: "The Myth of the 10x Developer",
    excerpt: "Unpacking the legend, what research actually shows, and what high leverage really looks like in practice.",
    content: `The "10x developer" myth has done more harm than good. It encourages a heroic individual model of software development that ignores how great software is actually built: through collaboration, communication, and shared context.\n\nHigh-leverage engineers exist. But their leverage comes from making the people around them more effective — through code reviews, documentation, mentorship, and asking the right questions.\n\nThe lone genius is a useful fiction.`,
    category: "Development",
    status: "Draft",
    author: "P. Mehta",
    date: "2026-05-03",
    reads: 0,
  },
];

const categoryMeta = {
  Technology:  { bg: "#eef2ff", color: "#3730a3", border: "#c7d2fe" },
  Development: { bg: "#f0fdf4", color: "#166534", border: "#bbf7d0" },
  Design:      { bg: "#fdf4ff", color: "#7e22ce", border: "#e9d5ff" },
  Lifestyle:   { bg: "#fff7ed", color: "#9a3412", border: "#fed7aa" },
  Other:       { bg: "#f5f5f4", color: "#57534e", border: "#d6d3d1" },
};

const getCatStyle = (cat) => categoryMeta[cat] || categoryMeta.Other;

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

const genId = () => Date.now();

/* ─────────────────────────────────────────
   CSS-IN-JS STYLES  (no external file needed)
───────────────────────────────────────── */
const injectStyles = () => {
  if (document.getElementById("blog-styles")) return;
  const style = document.createElement("style");
  style.id = "blog-styles";
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink: #1a1612;
      --ink-muted: #5c5248;
      --ink-faint: #9e9690;
      --paper: #faf8f5;
      --paper-dark: #f0ece6;
      --accent: #c0392b;
      --accent-light: #f9eae8;
      --success: #27ae60;
      --border: #e4ded7;
      --shadow-sm: 0 1px 3px rgba(26,22,18,.08);
      --shadow-md: 0 4px 16px rgba(26,22,18,.10);
      --shadow-lg: 0 12px 40px rgba(26,22,18,.16);
      --r: 4px;
      --r-lg: 8px;
      --t: 0.2s cubic-bezier(.4,0,.2,1);
      --font-d: 'Playfair Display', Georgia, serif;
      --font-b: 'DM Sans', sans-serif;
      --font-m: 'DM Mono', monospace;
    }

    .blog-root { font-family: var(--font-b); color: var(--ink); background: var(--paper); min-height: 100vh; }

    /* topbar */
    .topbar { background: var(--ink); padding: 16px 36px; display: flex; align-items: center; gap: 10px; border-bottom: 3px solid var(--accent); }
    .topbar-brand { font-family: var(--font-d); font-size: 1.25rem; color: var(--paper); font-style: italic; }
    .topbar-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
    .topbar-sub { font-size: .72rem; color: var(--ink-faint); letter-spacing: .1em; text-transform: uppercase; }

    /* header */
    .page-header { padding: 44px 36px 28px; border-bottom: 1px solid var(--border); display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; flex-wrap: wrap; }
    .eyebrow { font-size: .68rem; font-weight: 500; letter-spacing: .15em; text-transform: uppercase; color: var(--accent); margin-bottom: 6px; }
    .page-title { font-family: var(--font-d); font-size: 2.6rem; font-weight: 700; line-height: 1.05; letter-spacing: -.02em; }
    .page-sub { font-size: .85rem; color: var(--ink-muted); margin-top: 6px; font-weight: 300; }

    /* buttons */
    .btn { display: inline-flex; align-items: center; gap: 7px; font-family: var(--font-b); font-size: .78rem; font-weight: 500; letter-spacing: .04em; text-transform: uppercase; padding: 11px 20px; border-radius: var(--r); cursor: pointer; transition: all var(--t); border: none; white-space: nowrap; text-decoration: none; }
    .btn-primary { background: var(--ink); color: var(--paper); }
    .btn-primary:hover { background: var(--accent); transform: translateY(-1px); box-shadow: var(--shadow-md); }
    .btn-secondary { background: transparent; color: var(--ink-muted); border: 1px solid var(--border); }
    .btn-secondary:hover { border-color: var(--ink); color: var(--ink); background: var(--paper-dark); }
    .btn-danger-outline { background: transparent; color: var(--accent); border: 1px solid var(--accent); }
    .btn-danger-outline:hover { background: var(--accent); color: white; }
    .btn-danger { background: var(--accent); color: white; border: 1px solid var(--accent); }
    .btn-danger:hover { background: #a93226; }
    .btn-success { background: var(--success); color: white; border: none; }
    .btn-success:hover { background: #229954; }

    /* toolbar */
    .toolbar { padding: 22px 36px 0; display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
    .search-wrap { position: relative; flex: 1; min-width: 200px; max-width: 340px; }
    .search-icon { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); color: var(--ink-faint); pointer-events: none; font-size: .9rem; }
    .search-input { width: 100%; padding: 9px 14px 9px 34px; border: 1px solid var(--border); border-radius: var(--r); font-family: var(--font-b); font-size: .84rem; background: white; color: var(--ink); outline: none; transition: border-color var(--t), box-shadow var(--t); }
    .search-input:focus { border-color: var(--ink); box-shadow: 0 0 0 3px rgba(26,22,18,.06); }
    .filter-select { padding: 9px 13px; border: 1px solid var(--border); border-radius: var(--r); font-family: var(--font-b); font-size: .8rem; background: white; color: var(--ink); outline: none; cursor: pointer; }
    .filter-select:focus { border-color: var(--ink); }
    .toolbar-count { margin-left: auto; font-size: .75rem; color: var(--ink-faint); font-family: var(--font-m); }

    /* table */
    .table-wrap { margin: 22px 36px 0; border: 1px solid var(--border); border-radius: var(--r-lg); overflow: hidden; box-shadow: var(--shadow-sm); background: white; }
    .blog-table { width: 100%; border-collapse: collapse; }
    .blog-table thead { background: var(--ink); }
    .blog-table th { text-align: left; padding: 13px 18px; font-size: .65rem; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: #6b6560; white-space: nowrap; }
    .blog-table th:first-child { color: #c8c4bf; }
    .blog-table tbody tr { border-bottom: 1px solid var(--border); transition: background var(--t); }
    .blog-table tbody tr:last-child { border-bottom: none; }
    .blog-table tbody tr:hover { background: var(--paper); }
    .blog-table td { padding: 15px 18px; vertical-align: middle; }

    .post-title { font-family: var(--font-d); font-size: .95rem; font-weight: 700; color: var(--ink); display: block; margin-bottom: 2px; }
    .post-excerpt { font-size: .75rem; color: var(--ink-muted); display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }

    .badge { display: inline-block; padding: 3px 9px; border-radius: 2px; font-size: .65rem; font-weight: 500; letter-spacing: .06em; text-transform: uppercase; border: 1px solid; }

    .status-dot { display: inline-flex; align-items: center; gap: 5px; font-size: .76rem; color: var(--ink-muted); }
    .status-dot::before { content: ''; width: 7px; height: 7px; border-radius: 50%; background: #e67e22; flex-shrink: 0; }
    .status-dot.published::before { background: var(--success); }

    .date-text { font-family: var(--font-m); font-size: .72rem; color: var(--ink-faint); }
    .reads-text { font-family: var(--font-m); font-size: .72rem; color: var(--ink-faint); }

    .actions { display: flex; align-items: center; gap: 5px; }
    .action-btn { display: inline-flex; align-items: center; gap: 5px; padding: 5px 11px; border-radius: var(--r); border: 1px solid var(--border); font-family: var(--font-b); font-size: .7rem; font-weight: 500; cursor: pointer; transition: all var(--t); background: white; color: var(--ink-muted); }
    .action-btn.view:hover { background: #eef2ff; border-color: #818cf8; color: #3730a3; }
    .action-btn.edit:hover { background: #fff7ed; border-color: #fb923c; color: #9a3412; }
    .action-btn.del:hover { background: var(--accent-light); border-color: var(--accent); color: var(--accent); }

    /* empty */
    .empty { text-align: center; padding: 80px 40px; }
    .empty-icon { font-size: 2.8rem; opacity: .25; margin-bottom: 14px; }
    .empty-title { font-family: var(--font-d); font-size: 1.3rem; margin-bottom: 6px; }
    .empty-text { font-size: .85rem; color: var(--ink-muted); }

    /* toast */
    .toast-wrap { position: fixed; bottom: 28px; right: 28px; z-index: 9999; display: flex; flex-direction: column; gap: 8px; pointer-events: none; }
    .toast { display: flex; align-items: center; gap: 11px; padding: 13px 18px; border-radius: var(--r-lg); background: var(--ink); color: var(--paper); font-size: .83rem; box-shadow: var(--shadow-lg); pointer-events: auto; animation: slideUp .3s ease; min-width: 270px; font-family: var(--font-b); }
    .toast.success { border-left: 4px solid var(--success); }
    .toast.error   { border-left: 4px solid var(--accent); }
    @keyframes slideUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }

    /* modal */
    .overlay { position: fixed; inset: 0; background: rgba(26,22,18,.52); backdrop-filter: blur(3px); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 20px; animation: fadeIn .2s ease; }
    @keyframes fadeIn { from{opacity:0} to{opacity:1} }
    .modal { background: white; border-radius: var(--r-lg); width: 100%; max-width: 460px; box-shadow: var(--shadow-lg); overflow: hidden; animation: scaleIn .25s cubic-bezier(.34,1.56,.64,1); }
    @keyframes scaleIn { from{opacity:0;transform:scale(.9)} to{opacity:1;transform:scale(1)} }
    .modal-header { background: var(--ink); padding: 22px 24px 18px; display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; }
    .modal-icon-wrap { width: 40px; height: 40px; border-radius: 50%; background: rgba(192,57,43,.25); display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 1.1rem; }
    .modal-title-wrap {}
    .modal-title { font-family: var(--font-d); font-size: 1.2rem; font-weight: 700; color: var(--paper); margin-bottom: 2px; }
    .modal-sub { font-size: .72rem; color: var(--ink-faint); letter-spacing: .06em; text-transform: uppercase; }
    .modal-close { background: transparent; border: none; cursor: pointer; color: var(--ink-faint); font-size: 1.1rem; padding: 2px; transition: color var(--t); line-height: 1; }
    .modal-close:hover { color: var(--paper); }
    .modal-body { padding: 24px; }
    .modal-post-card { background: var(--paper); border: 1px solid var(--border); border-radius: var(--r); padding: 14px 16px; margin-bottom: 18px; }
    .modal-post-title { font-family: var(--font-d); font-size: .95rem; font-weight: 700; color: var(--ink); margin-bottom: 4px; }
    .modal-post-meta { font-size: .72rem; color: var(--ink-muted); display: flex; gap: 10px; }
    .modal-warning { font-size: .84rem; color: var(--ink-muted); line-height: 1.65; }
    .modal-warning strong { color: var(--accent); }
    .modal-footer { padding: 0 24px 24px; display: flex; gap: 9px; justify-content: flex-end; }

    /* view page */
    .view-nav { background: var(--ink); padding: 13px 36px; display: flex; align-items: center; gap: 10px; border-bottom: 3px solid var(--accent); }
    .view-nav-back { display: inline-flex; align-items: center; gap: 7px; color: var(--paper); font-size: .76rem; font-weight: 500; cursor: pointer; background: none; border: none; letter-spacing: .05em; text-transform: uppercase; opacity: .65; transition: opacity var(--t); }
    .view-nav-back:hover { opacity: 1; }
    .view-nav-sep, .view-nav-crumb { color: var(--ink-muted); font-size: .76rem; }
    .view-hero { border-bottom: 1px solid var(--border); padding: 50px 36px 36px; max-width: 820px; }
    .view-category { display: inline-block; font-size: .65rem; font-weight: 500; letter-spacing: .12em; text-transform: uppercase; color: var(--accent); border-bottom: 2px solid var(--accent); padding-bottom: 2px; margin-bottom: 14px; }
    .view-title { font-family: var(--font-d); font-size: 2.8rem; font-weight: 700; line-height: 1.08; letter-spacing: -.02em; margin-bottom: 18px; }
    .view-meta { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
    .view-meta-item { display: flex; align-items: center; gap: 5px; font-size: .78rem; color: var(--ink-muted); }
    .view-meta-div { width: 4px; height: 4px; border-radius: 50%; background: var(--border); }
    .view-body { padding: 44px 36px; max-width: 820px; }
    .view-content { font-size: 1.02rem; line-height: 1.9; color: var(--ink); font-weight: 300; }
    .view-content p { margin-bottom: 1.5em; }
    .view-actions { display: flex; gap: 9px; padding: 24px 36px; border-top: 1px solid var(--border); max-width: 820px; }

    /* edit page */
    .edit-header { background: var(--ink); padding: 16px 36px; display: flex; align-items: center; justify-content: space-between; border-bottom: 3px solid var(--accent); }
    .edit-header-left { display: flex; align-items: center; gap: 12px; }
    .edit-header-title { font-family: var(--font-d); font-size: 1.05rem; font-style: italic; color: var(--paper); }
    .edit-body { max-width: 760px; margin: 0 auto; padding: 44px 36px; }
    .edit-section { margin-bottom: 26px; }
    .edit-label { display: block; font-size: .68rem; font-weight: 500; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-muted); margin-bottom: 7px; }
    .edit-input, .edit-textarea, .edit-select { width: 100%; padding: 11px 15px; border: 1px solid var(--border); border-radius: var(--r); font-family: var(--font-b); font-size: .88rem; color: var(--ink); background: white; outline: none; transition: border-color var(--t), box-shadow var(--t); }
    .edit-input:focus, .edit-textarea:focus, .edit-select:focus { border-color: var(--ink); box-shadow: 0 0 0 3px rgba(26,22,18,.06); }
    .edit-textarea { resize: vertical; min-height: 200px; line-height: 1.7; }
    .edit-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
    .edit-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 28px; border-top: 1px solid var(--border); margin-top: 28px; }
    .edit-footer-right { display: flex; gap: 9px; }
    .edit-hint { font-size: .73rem; color: var(--ink-faint); }

    /* pagination */
    .pagination { display: flex; align-items: center; justify-content: center; gap: 5px; padding: 28px 36px 0; }
    .page-btn { width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; border-radius: var(--r); border: 1px solid var(--border); background: white; font-family: var(--font-m); font-size: .76rem; color: var(--ink-muted); cursor: pointer; transition: all var(--t); }
    .page-btn:hover { border-color: var(--ink); color: var(--ink); background: var(--paper-dark); }
    .page-btn.active { background: var(--ink); color: var(--paper); border-color: var(--ink); }

    /* stats bar */
    .stats-bar { display: flex; gap: 0; border-bottom: 1px solid var(--border); padding: 0 36px; overflow-x: auto; }
    .stat-item { padding: 14px 22px 14px 0; margin-right: 22px; border-right: 1px solid var(--border); display: flex; flex-direction: column; gap: 2px; white-space: nowrap; }
    .stat-item:last-child { border-right: none; }
    .stat-num { font-family: var(--font-m); font-size: 1.4rem; color: var(--ink); font-weight: 400; }
    .stat-label { font-size: .65rem; color: var(--ink-faint); text-transform: uppercase; letter-spacing: .1em; }

    @media (max-width: 700px) {
      .topbar, .page-header, .toolbar, .table-wrap, .view-hero, .view-body, .view-actions, .edit-body, .edit-header { padding-left: 16px; padding-right: 16px; }
      .edit-row { grid-template-columns: 1fr; }
      .page-title { font-size: 1.9rem; }
      .view-title { font-size: 1.8rem; }
      .blog-table th:nth-child(3), .blog-table td:nth-child(3),
      .blog-table th:nth-child(5), .blog-table td:nth-child(5),
      .blog-table th:nth-child(6), .blog-table td:nth-child(6) { display: none; }
    }
  `;
  document.head.appendChild(style);
};

/* ─────────────────────────────────────────
   TOAST
───────────────────────────────────────── */
function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="toast-wrap">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`} onClick={() => removeToast(t.id)} style={{ cursor: "pointer" }}>
          <span style={{ fontSize: "1rem" }}>{t.type === "success" ? "✓" : "✕"}</span>
          <span style={{ flex: 1 }}>{t.message}</span>
          <span style={{ opacity: 0.5, fontSize: ".75rem" }}>dismiss</span>
        </div>
      ))}
    </div>
  );
}

function useToasts() {
  const [toasts, setToasts] = useState([]);
  const add = (message, type = "success") => {
    const id = Date.now();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 4000);
  };
  const remove = (id) => setToasts((p) => p.filter((t) => t.id !== id));
  return { toasts, add, remove };
}

/* ─────────────────────────────────────────
   DELETE MODAL
───────────────────────────────────────── */
function DeleteModal({ post, onConfirm, onCancel }) {
  if (!post) return null;
  const cat = getCatStyle(post.category);
  return (
    <div className="overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal">
        <div className="modal-header">
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            <div className="modal-icon-wrap">🗑</div>
            <div className="modal-title-wrap">
              <div className="modal-title">Delete Post</div>
              <div className="modal-sub">This action is permanent</div>
            </div>
          </div>
          <button className="modal-close" onClick={onCancel}>✕</button>
        </div>
        <div className="modal-body">
          <div className="modal-post-card">
            <div className="modal-post-title">{post.title}</div>
            <div className="modal-post-meta">
              <span
                className="badge"
                style={{ background: cat.bg, color: cat.color, borderColor: cat.border }}
              >
                {post.category}
              </span>
              <span>{post.author}</span>
              <span>{formatDate(post.date)}</span>
            </div>
          </div>
          <p className="modal-warning">
            Are you sure you want to permanently delete this post?{" "}
            <strong>This cannot be undone.</strong> All associated data including comments, views, and
            metadata will be removed from the system immediately.
          </p>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger" onClick={onConfirm}>Delete Post</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   VIEW PAGE
───────────────────────────────────────── */
function ViewPage({ post, onBack, onEdit, onDelete }) {
  const cat = getCatStyle(post.category);
  return (
    <div className="blog-root">
      <nav className="view-nav">
        <button className="view-nav-back" onClick={onBack}>← Back</button>
        <span className="view-nav-sep">/</span>
        <span className="view-nav-crumb">View Post</span>
      </nav>

      <div className="view-hero">
        <div className="view-category">{post.category}</div>
        <h1 className="view-title">{post.title}</h1>
        <div className="view-meta">
          <div className="view-meta-item">
            <span>✍</span><span>{post.author}</span>
          </div>
          <div className="view-meta-div" />
          <div className="view-meta-item">
            <span>📅</span><span>{formatDate(post.date)}</span>
          </div>
          <div className="view-meta-div" />
          <div className="view-meta-item">
            <span>👁</span><span>{post.reads.toLocaleString()} reads</span>
          </div>
          <div className="view-meta-div" />
          <div
            className="view-meta-item"
            style={{ color: post.status === "Published" ? "#27ae60" : "#e67e22" }}
          >
            ● {post.status}
          </div>
        </div>
      </div>

      <div className="view-body">
        <div className="view-content">
          {post.content.split("\n\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>

      <div className="view-actions">
        <button className="btn btn-secondary" onClick={onBack}>← Back to list</button>
        <button className="btn btn-primary" onClick={onEdit}>Edit Post</button>
        <button className="btn btn-danger-outline" onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   EDIT / CREATE PAGE
───────────────────────────────────────── */
function EditPage({ post, onBack, onSave }) {
  const isNew = !post;
  const [form, setForm] = useState(
    post
      ? { ...post }
      : { title: "", excerpt: "", content: "", category: "Technology", status: "Draft", author: "", date: new Date().toISOString().slice(0, 10), reads: 0 }
  );

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const valid = form.title.trim() && form.excerpt.trim() && form.author.trim();

  return (
    <div className="blog-root">
      <header className="edit-header">
        <div className="edit-header-left">
          <button className="btn btn-secondary" style={{ padding: "7px 14px", textTransform: "none", letterSpacing: 0 }} onClick={onBack}>
            ← Back
          </button>
          <span className="edit-header-title">{isNew ? "New Post" : "Edit Post"}</span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-secondary" onClick={onBack}>Discard</button>
          <button className="btn btn-success" disabled={!valid} onClick={() => onSave(form)} style={{ opacity: valid ? 1 : 0.5, cursor: valid ? "pointer" : "not-allowed" }}>
            {isNew ? "Publish Post" : "Save Changes"}
          </button>
        </div>
      </header>

      <div className="edit-body">
        <div className="edit-section">
          <label className="edit-label">Post Title *</label>
          <input className="edit-input" value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Enter a compelling title…" />
        </div>

        <div className="edit-section">
          <label className="edit-label">Excerpt / Summary *</label>
          <input className="edit-input" value={form.excerpt} onChange={(e) => set("excerpt", e.target.value)} placeholder="A brief one-sentence summary of the post…" />
        </div>

        <div className="edit-section">
          <label className="edit-label">Content</label>
          <textarea className="edit-textarea" value={form.content} onChange={(e) => set("content", e.target.value)} placeholder="Write your post content here…" style={{ minHeight: 260 }} />
        </div>

        <div className="edit-row edit-section">
          <div>
            <label className="edit-label">Category</label>
            <select className="edit-select" value={form.category} onChange={(e) => set("category", e.target.value)}>
              {["Technology", "Lifestyle", "Development", "Design", "Other"].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="edit-label">Status</label>
            <select className="edit-select" value={form.status} onChange={(e) => set("status", e.target.value)}>
              <option>Draft</option>
              <option>Published</option>
            </select>
          </div>
        </div>

        <div className="edit-row edit-section">
          <div>
            <label className="edit-label">Author *</label>
            <input className="edit-input" value={form.author} onChange={(e) => set("author", e.target.value)} placeholder="Author name…" />
          </div>
          <div>
            <label className="edit-label">Date</label>
            <input className="edit-input" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
          </div>
        </div>

        <div className="edit-footer">
          <span className="edit-hint">* Required fields</span>
          <div className="edit-footer-right">
            <button className="btn btn-secondary" onClick={onBack}>Cancel</button>
            <button className="btn btn-success" disabled={!valid} onClick={() => onSave(form)} style={{ opacity: valid ? 1 : 0.5, cursor: valid ? "pointer" : "not-allowed" }}>
              {isNew ? "Publish Post" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   BLOG LIST PAGE
───────────────────────────────────────── */
const PER_PAGE = 5;

function BlogList({ posts, onView, onEdit, onCreate, onDelete }) {

  console.log("Rendering BlogList with posts:", posts);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = posts.filter((p) => {
    const q = search.toLowerCase();
    const matchQ = p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
    const matchCat = catFilter === "All" || p.category === catFilter;
    const matchSt = statusFilter === "All" || p.status === statusFilter;
    return matchQ && matchCat && matchSt;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const published = posts.filter((p) => p.status === "Published").length;
  const drafts = posts.filter((p) => p.status === "Draft").length;
  const totalReads = posts.reduce((s, p) => s + p.reads, 0);

  useEffect(() => { setPage(1); }, [search, catFilter, statusFilter]);

  return (
    <div className="blog-root">
      {/* Topbar */}
      <nav className="topbar">
        <span className="topbar-brand">The Ink</span>
        <span className="topbar-dot" />
        <span className="topbar-sub">CMS Dashboard</span>
      </nav>

      {/* Header */}
      <header className="page-header">
        <div>
          <div className="eyebrow">Content Management</div>
          <h1 className="page-title">Blog Posts</h1>
          <p className="page-sub">Manage, publish, and organise your editorial content</p>
        </div>
        <button className="btn btn-primary" onClick={onCreate}>
          <span style={{ fontSize: "1rem" }}>+</span> New Post
        </button>
      </header>

      {/* Stats */}
      <div className="stats-bar">
        {[
          { num: posts.length, label: "Total Posts" },
          { num: published, label: "Published" },
          { num: drafts, label: "Drafts" },
          { num: totalReads.toLocaleString(), label: "Total Reads" },
        ].map((s) => (
          <div className="stat-item" key={s.label}>
            <span className="stat-num">{s.num}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            placeholder="Search posts, authors…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="filter-select" value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
          <option value="All">All Categories</option>
          {["Technology", "Lifestyle", "Development", "Design", "Other"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option>Published</option>
          <option>Draft</option>
        </select>
        <span className="toolbar-count">
          {filtered.length} / {posts.length} posts
        </span>
      </div>

      {/* Table */}
      <div className="table-wrap">
        {visible.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">📭</div>
            <div className="empty-title">No posts found</div>
            <p className="empty-text">Try adjusting your filters or create a new post.</p>
          </div>
        ) : (
          <table className="blog-table">
            <thead>
              <tr>
                <th>Post</th>
                <th>Category</th>
                <th>Status</th>
                <th>Author</th>
                <th>Date</th>
                <th>Reads</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((post) => {
                const cat = getCatStyle(post.category);
                return (
                  <tr key={post.id}>
                    <td style={{ maxWidth: 280 }}>
                      <span className="post-title">{post.title}</span>
                      <span className="post-excerpt">{post.excerpt}</span>
                    </td>
                    <td>
                      <span className="badge" style={{ background: cat.bg, color: cat.color, borderColor: cat.border }}>
                        {post.category}
                      </span>
                    </td>
                    <td>
                      <span className={`status-dot ${post.status === "Published" ? "published" : ""}`}>
                        {post.status}
                      </span>
                    </td>
                    <td><span className="date-text">{post.author}</span></td>
                    <td><span className="date-text">{formatDate(post.date)}</span></td>
                    <td><span className="reads-text">{post.reads.toLocaleString()}</span></td>
                    <td>
                      <div className="actions">
                        <button className="action-btn view" onClick={() => onView(post)}>👁 View</button>
                        <button className="action-btn edit" onClick={() => onEdit(post)}>✎ Edit</button>
                        <button className="action-btn del" onClick={() => onDelete(post)}>🗑 Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button className="page-btn" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={safePage === 1} style={{ opacity: safePage === 1 ? 0.4 : 1 }}>‹</button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button key={n} className={`page-btn ${n === safePage ? "active" : ""}`} onClick={() => setPage(n)}>{n}</button>
          ))}
          <button className="page-btn" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={safePage === totalPages} style={{ opacity: safePage === totalPages ? 0.4 : 1 }}>›</button>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────
   ROOT APP
───────────────────────────────────────── */
export default function BlogPage({blogs}) {
  useEffect(() => { injectStyles(); }, []);
console.log("Initial blogs data:", blogs);
  const [posts, setPosts] = useState([...blogs]);
  const [page, setPage] = useState("list"); // list | view | edit | create
  const [activePost, setActivePost] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { toasts, add: addToast, remove: removeToast } = useToasts();

  /* Navigation helpers */
  const goList = () => { setPage("list"); setActivePost(null); };
  const goView = (post) => { setActivePost(post); setPage("view"); };
  const goEdit = (post) => { setActivePost(post); setPage("edit"); };
  const goCreate = () => { setActivePost(null); setPage("create"); };

  /* CRUD */
 const handleSave = async (form) => {

  try {
    // UPDATE POST
    if (activePost) {
      setPosts((p) =>
        p.map((x) => (x.id === form.id ? { ...form } : x))
      );

      addToast("Post updated successfully ✓", "success");
    }

    // CREATE POST
    else {

      console.log("Saving new post to API...", form);
      const response = await fetch(
        "http://localhost:5000/api/blogs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            newBlog: {
              title: form.title,
              excerpt: form.excerpt,
              content: form.content,
              category: form.category,
              status: form.status,
              author: form.author,
              date: form.date,
              reads: form.reads || 0,
            },
          }),
        }
      );

      const result = await response.json();

      console.log("API Response:", result);

      if (!response.ok) {
        throw new Error(result.message || "Failed to create blog");
      }

      // Add new post in frontend state
      const createdPost = {
        ...form,
        id: result.data._id,
      };

      setPosts((p) => [createdPost, ...p]);

      addToast("New post published ✓", "success");
    }

    goList();
  } catch (error) {
    console.error("Error saving post:", error);

    addToast("Failed to save post ✗", "error");
  }
};

  const openDelete = (post) => setDeleteTarget(post);

  // const confirmDelete = () => {
  //   setPosts((p) => p.filter((x) => x.id !== deleteTarget.id));
  //   addToast(`"${deleteTarget.title}" deleted successfully`, "success");
  //   setDeleteTarget(null);
  //   if (page !== "list") goList();
  // };

const confirmDelete = async () => {
  try {
    const response = await deleteBlog(deleteTarget._id);

    if (response.success) {
      setPosts((p) =>
        p.filter((x) => x._id !== deleteTarget._id)
      );

      addToast(
        `"${deleteTarget.title}" deleted successfully`,
        "success"
      );

      setDeleteTarget(null);

      if (page !== "list") goList();
    }
  } catch (error) {
    console.error(error);

    addToast("Failed to delete blog", "error");
  }
};

  /* Render */
  if (page === "view" && activePost) {
    return (
      <>
        <ViewPage
          post={activePost}
          onBack={goList}
          onEdit={() => goEdit(activePost)}
          onDelete={() => openDelete(activePost)}
        />
        {deleteTarget && <DeleteModal post={deleteTarget} onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)} />}
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </>
    );
  }

  if (page === "edit" && activePost) {
    return (
      <>
        <EditPage post={activePost} onBack={goList} onSave={handleSave} />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </>
    );
  }

  if (page === "create") {
    return (
      <>
        <EditPage post={null} onBack={goList} onSave={handleSave} />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </>
    );
  }

  return (
    <>
      <BlogList
        posts={posts}
        onView={goView}
        onEdit={goEdit}
        onCreate={goCreate}
        onDelete={openDelete}
      />
      {deleteTarget && <DeleteModal post={deleteTarget} onConfirm={confirmDelete} onCancel={() => setDeleteTarget(null)} />}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </>
  );
}