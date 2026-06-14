"use client";

import { useState } from "react";

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </svg>
);

export default function DazzlingDivaNavbar() {
  const [cartCount] = useState(1);

  const navLinks = ["Home", "Shop", "Three Piece", "Two Piece", "Hijab"];

  return (
    <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif" }}>
      {/* Announcement Bar */}
      <div
        style={{
          backgroundColor: "#2d1b4e",
          color: "#ffffff",
          textAlign: "center",
          padding: "7px 16px",
          fontSize: "12.5px",
          letterSpacing: "0.01em",
        }}
      >
        Get{" "}
        <span style={{ color: "#f5c518", fontWeight: 700 }}>30% OFF</span> Your
        First Order{" "}
        <span style={{ color: "#f5c518", fontWeight: 700 }}>30% OFF</span>{" "}
        <span style={{ color: "#f5c518", marginLeft: 4, marginRight: 4 }}>✦</span>{" "}
        Order Now And Get A{" "}
        <span style={{ color: "#f5c518", fontWeight: 700 }}>Free</span> Delivery
        Inside Dhaka City.
      </div>

      {/* Main Navbar */}
      <nav
        style={{
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e8e0f0",
          padding: "0 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "60px",
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "22px",
            fontWeight: 700,
            color: "#2d1b4e",
            letterSpacing: "0.01em",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          Dazzling Diva
        </div>

        {/* Nav Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              style={{
                color: "#2d2d2d",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: 400,
                whiteSpace: "nowrap",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#6b21a8")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#2d2d2d")}
            >
              {link}
            </a>
          ))}

          {/* New Arrivals */}
          <a
            href="#"
            style={{
              backgroundColor: "#2d1b4e",
              color: "#ffffff",
              textDecoration: "none",
              fontSize: "13.5px",
              fontWeight: 600,
              padding: "7px 16px",
              borderRadius: "4px",
              whiteSpace: "nowrap",
              transition: "background-color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#3d2660")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#2d1b4e")}
          >
            New Arrivals
          </a>

          {/* Deals & Offers */}
          <a
            href="#"
            style={{
              backgroundColor: "#f5c518",
              color: "#1a1a1a",
              textDecoration: "none",
              fontSize: "13.5px",
              fontWeight: 600,
              padding: "7px 16px",
              borderRadius: "4px",
              whiteSpace: "nowrap",
              transition: "background-color 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e6b800")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#f5c518")}
          >
            Deals &amp; Offers
          </a>
        </div>

        {/* Icons */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          {/* Search */}
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#2d2d2d",
              padding: "4px",
              display: "flex",
              alignItems: "center",
            }}
            aria-label="Search"
          >
            <SearchIcon />
          </button>

          {/* User */}
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#2d2d2d",
              padding: "4px",
              display: "flex",
              alignItems: "center",
            }}
            aria-label="Account"
          >
            <UserIcon />
          </button>

          {/* Cart */}
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#2d2d2d",
              padding: "4px",
              display: "flex",
              alignItems: "center",
              position: "relative",
            }}
            aria-label="Cart"
          >
            <CartIcon />
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  backgroundColor: "#f5c518",
                  color: "#1a1a1a",
                  fontSize: "10px",
                  fontWeight: 700,
                  borderRadius: "50%",
                  width: "16px",
                  height: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  lineHeight: 1,
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </div>
  );
}