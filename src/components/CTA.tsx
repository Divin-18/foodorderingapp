"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function CTA() {
  return (
    <section style={{ padding: "100px 0" }}>
      <div className="container">
        <div
          style={{
            background: "var(--gradient-primary)",
            borderRadius: "var(--radius-xl)",
            padding: "80px 60px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "20%",
              left: "5%",
              fontSize: "60px",
              opacity: 0.3,
            }}
          >
            🍔
          </div>
          <div
            style={{
              position: "absolute",
              bottom: "20%",
              right: "5%",
              fontSize: "60px",
              opacity: 0.3,
            }}
          >
            🍕
          </div>
          <div
            style={{
              position: "absolute",
              top: "50%",
              right: "15%",
              fontSize: "40px",
              opacity: 0.3,
            }}
          >
            🍟
          </div>

          <h2
            style={{
              fontSize: "clamp(32px, 4vw, 48px)",
              fontWeight: 700,
              marginBottom: "20px",
              color: "white",
            }}
          >
            Hungry? Order Now!
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "rgba(255,255,255,0.9)",
              marginBottom: "40px",
              maxWidth: "600px",
              margin: "0 auto 40px",
            }}
          >
            Get 20% off on your first order. Use code <strong>TASTY20</strong>{" "}
            at checkout.
          </p>
          <Link
            href="/menu"
            className="btn"
            style={{
              background: "white",
              color: "var(--primary)",
              padding: "18px 42px",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Order Now <FiArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
