"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo / Company Name */}
      <div className="logo">
        Home<span>Fix</span>
      </div>

      {/* Menu Links */}
      <ul className="menu">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/services">Services</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}