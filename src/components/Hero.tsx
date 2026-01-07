"use client";

import Link from "next/link";
import { FiArrowRight, FiStar, FiClock, FiTruck } from "react-icons/fi";

export default function Hero() {
  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        paddingTop: "100px",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(circle at 20% 50%, rgba(255, 107, 53, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 140, 90, 0.1) 0%, transparent 40%), var(--bg-primary)",
          zIndex: -1,
        }}
      />
      <div
        className="animate-float"
        style={{
          position: "absolute",
          top: "20%",
          right: "10%",
          fontSize: "80px",
          opacity: 0.8,
        }}
      >
        🍔
      </div>
      <div
        className="animate-float"
        style={{
          position: "absolute",
          bottom: "20%",
          right: "25%",
          fontSize: "60px",
          opacity: 0.7,
          animationDelay: "1s",
        }}
      >
        🍕
      </div>
      <div
        className="animate-float"
        style={{
          position: "absolute",
          top: "40%",
          right: "5%",
          fontSize: "50px",
          opacity: 0.6,
          animationDelay: "2s",
        }}
      >
        🍟
      </div>

      <div className="container">
        <div style={{ maxWidth: "700px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255, 107, 53, 0.15)",
              border: "1px solid rgba(255, 107, 53, 0.3)",
              borderRadius: "var(--radius-full)",
              padding: "8px 20px",
              marginBottom: "24px",
            }}
          >
            <span>🔥</span>
            <span
              style={{
                fontSize: "14px",
                fontWeight: 500,
                color: "var(--primary)",
              }}
            >
              #1 Food Delivery App
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(40px, 5vw, 72px)",
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: "24px",
            }}
          >
            Your Favorite Food,{" "}
            <span
              style={{
                background: "var(--gradient-primary)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Delivered Fast
            </span>
          </h1>

          <p
            style={{
              fontSize: "18px",
              color: "var(--text-secondary)",
              lineHeight: 1.8,
              marginBottom: "40px",
            }}
          >
            Order delicious meals from the best restaurants near you. Fresh
            ingredients, amazing flavors, and lightning-fast delivery right to
            your doorstep.
          </p>

          <div
            style={{
              display: "flex",
              gap: "16px",
              marginBottom: "60px",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/menu"
              className="btn btn-primary"
              style={{ padding: "16px 36px", fontSize: "17px" }}
            >
              Order Now <FiArrowRight size={20} />
            </Link>
            <Link
              href="/menu"
              className="btn btn-secondary"
              style={{ padding: "16px 36px", fontSize: "17px" }}
            >
              View Menu
            </Link>
          </div>

          <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
            <div>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: 700,
                  background: "var(--gradient-primary)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                500+
              </div>
              <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
                Restaurants
              </div>
            </div>
            <div>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: 700,
                  background: "var(--gradient-primary)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                50K+
              </div>
              <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
                Happy Customers
              </div>
            </div>
            <div>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: 700,
                  background: "var(--gradient-primary)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                4.9
              </div>
              <div style={{ fontSize: "14px", color: "var(--text-secondary)" }}>
                Average Rating
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
