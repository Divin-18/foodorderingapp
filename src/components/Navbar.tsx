"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { FiShoppingCart, FiUser, FiMenu, FiX, FiSearch } from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const itemCount = useCartStore((state) => state.getItemCount());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: "16px 0",
        transition: "all 0.3s ease",
        background: isScrolled ? "rgba(10, 10, 10, 0.95)" : "transparent",
        backdropFilter: isScrolled ? "blur(20px)" : "none",
        borderBottom: isScrolled
          ? "1px solid rgba(255, 255, 255, 0.1)"
          : "none",
      }}
    >
      <div className="container flex-between">
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "45px",
                height: "45px",
                background: "var(--gradient-primary)",
                borderRadius: "var(--radius-md)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
              }}
            >
              🍔
            </div>
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                background: "var(--gradient-primary)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              TastyBites
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "40px",
          }}
          className="desktop-nav"
        >
          <Link
            href="/"
            style={{
              color: "var(--text-primary)",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: 500,
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--primary)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text-primary)")
            }
          >
            Home
          </Link>
          <Link
            href="/menu"
            style={{
              color: "var(--text-primary)",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: 500,
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--primary)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text-primary)")
            }
          >
            Menu
          </Link>
          <Link
            href="/about"
            style={{
              color: "var(--text-primary)",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: 500,
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--primary)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text-primary)")
            }
          >
            About
          </Link>
          <Link
            href="/contact"
            style={{
              color: "var(--text-primary)",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: 500,
              transition: "color 0.3s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "var(--primary)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "var(--text-primary)")
            }
          >
            Contact
          </Link>
        </nav>

        {/* Right Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          {/* Search Button */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            style={{
              width: "44px",
              height: "44px",
              background: "var(--bg-tertiary)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "var(--radius-full)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "var(--text-primary)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--primary)";
              e.currentTarget.style.color = "var(--primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
              e.currentTarget.style.color = "var(--text-primary)";
            }}
          >
            <FiSearch size={20} />
          </button>

          {/* Cart Button */}
          <Link href="/cart">
            <button
              style={{
                width: "44px",
                height: "44px",
                background: "var(--bg-tertiary)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "var(--radius-full)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "var(--text-primary)",
                transition: "all 0.3s ease",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--primary)";
                e.currentTarget.style.color = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.color = "var(--text-primary)";
              }}
            >
              <FiShoppingCart size={20} />
              {itemCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-5px",
                    right: "-5px",
                    background: "var(--primary)",
                    color: "white",
                    fontSize: "12px",
                    fontWeight: 600,
                    width: "22px",
                    height: "22px",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {itemCount}
                </span>
              )}
            </button>
          </Link>

          {/* User Button */}
          <Link href="/auth/login">
            <button
              style={{
                width: "44px",
                height: "44px",
                background: "var(--bg-tertiary)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: "var(--radius-full)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "var(--text-primary)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--primary)";
                e.currentTarget.style.color = "var(--primary)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.color = "var(--text-primary)";
              }}
            >
              <FiUser size={20} />
            </button>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="mobile-menu-btn"
            style={{
              width: "44px",
              height: "44px",
              background: "var(--gradient-primary)",
              border: "none",
              borderRadius: "var(--radius-md)",
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "white",
            }}
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            padding: "20px",
            background: "rgba(10, 10, 10, 0.98)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <div className="container">
            <div
              style={{
                position: "relative",
                maxWidth: "600px",
                margin: "0 auto",
              }}
            >
              <input
                type="text"
                placeholder="Search for delicious food..."
                className="input"
                style={{
                  paddingLeft: "50px",
                  fontSize: "18px",
                }}
                autoFocus
              />
              <FiSearch
                size={22}
                style={{
                  position: "absolute",
                  left: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "var(--text-muted)",
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className="mobile-menu"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "rgba(10, 10, 10, 0.98)",
            backdropFilter: "blur(20px)",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <Link
            href="/"
            style={{
              color: "var(--text-primary)",
              textDecoration: "none",
              fontSize: "18px",
              fontWeight: 500,
              padding: "12px 0",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            Home
          </Link>
          <Link
            href="/menu"
            style={{
              color: "var(--text-primary)",
              textDecoration: "none",
              fontSize: "18px",
              fontWeight: 500,
              padding: "12px 0",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            Menu
          </Link>
          <Link
            href="/about"
            style={{
              color: "var(--text-primary)",
              textDecoration: "none",
              fontSize: "18px",
              fontWeight: 500,
              padding: "12px 0",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            }}
          >
            About
          </Link>
          <Link
            href="/contact"
            style={{
              color: "var(--text-primary)",
              textDecoration: "none",
              fontSize: "18px",
              fontWeight: 500,
              padding: "12px 0",
            }}
          >
            Contact
          </Link>
        </div>
      )}

      <style jsx>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
