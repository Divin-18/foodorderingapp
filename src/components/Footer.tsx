"use client";

import Link from "next/link";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiYoutube,
} from "react-icons/fi";

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg-secondary)",
        borderTop: "1px solid rgba(255, 255, 255, 0.05)",
        paddingTop: "80px",
        paddingBottom: "30px",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "48px",
            marginBottom: "60px",
          }}
        >
          {/* Brand Column */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "24px",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "var(--gradient-primary)",
                  borderRadius: "var(--radius-md)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "28px",
                }}
              >
                🍔
              </div>
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 700,
                  background: "var(--gradient-primary)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                TastyBites
              </span>
            </div>
            <p
              style={{
                color: "var(--text-secondary)",
                lineHeight: 1.8,
                marginBottom: "24px",
              }}
            >
              Delivering happiness one bite at a time. Fresh ingredients, bold
              flavors, and unforgettable dining experience.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              {[FiFacebook, FiTwitter, FiInstagram, FiYoutube].map(
                (Icon, index) => (
                  <a
                    key={index}
                    href="#"
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "var(--bg-tertiary)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "var(--radius-full)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--text-secondary)",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "var(--primary)";
                      e.currentTarget.style.color = "white";
                      e.currentTarget.style.borderColor = "var(--primary)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "var(--bg-tertiary)";
                      e.currentTarget.style.color = "var(--text-secondary)";
                      e.currentTarget.style.borderColor =
                        "rgba(255, 255, 255, 0.1)";
                    }}
                  >
                    <Icon size={20} />
                  </a>
                )
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 600,
                marginBottom: "24px",
                color: "var(--text-primary)",
              }}
            >
              Quick Links
            </h3>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {[
                "Home",
                "Menu",
                "About Us",
                "Contact",
                "Order Now",
                "Track Order",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    style={{
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--primary)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-secondary)")
                    }
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 600,
                marginBottom: "24px",
                color: "var(--text-primary)",
              }}
            >
              Popular Categories
            </h3>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              {[
                "Burgers",
                "Pizza",
                "Sushi",
                "Salads",
                "Desserts",
                "Beverages",
              ].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    style={{
                      color: "var(--text-secondary)",
                      textDecoration: "none",
                      transition: "color 0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--primary)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-secondary)")
                    }
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 600,
                marginBottom: "24px",
                color: "var(--text-primary)",
              }}
            >
              Contact Us
            </h3>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "18px",
              }}
            >
              <li
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <FiMapPin
                  size={20}
                  style={{ color: "var(--primary)", marginTop: "2px" }}
                />
                <span style={{ color: "var(--text-secondary)" }}>
                  123 Food Street, Flavor Town, FT 12345
                </span>
              </li>
              <li
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <FiPhone size={20} style={{ color: "var(--primary)" }} />
                <span style={{ color: "var(--text-secondary)" }}>
                  +1 (555) 123-4567
                </span>
              </li>
              <li
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <FiMail size={20} style={{ color: "var(--primary)" }} />
                <span style={{ color: "var(--text-secondary)" }}>
                  hello@tastybites.com
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div
          style={{
            background: "var(--gradient-glass)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "var(--radius-lg)",
            padding: "40px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "24px",
            marginBottom: "40px",
          }}
        >
          <div>
            <h3
              style={{ fontSize: "24px", fontWeight: 600, marginBottom: "8px" }}
            >
              Subscribe to our Newsletter
            </h3>
            <p style={{ color: "var(--text-secondary)" }}>
              Get exclusive offers and updates delivered to your inbox
            </p>
          </div>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <input
              type="email"
              placeholder="Enter your email"
              className="input"
              style={{ width: "280px" }}
            />
            <button className="btn btn-primary">Subscribe</button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: "24px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
            © 2026 TastyBites. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "24px" }}>
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map(
              (item) => (
                <Link
                  key={item}
                  href="#"
                  style={{
                    color: "var(--text-muted)",
                    textDecoration: "none",
                    fontSize: "14px",
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--primary)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--text-muted)")
                  }
                >
                  {item}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
