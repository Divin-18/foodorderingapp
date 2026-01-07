"use client";

import { FiTruck, FiShield, FiClock, FiAward } from "react-icons/fi";

const features = [
  {
    icon: FiTruck,
    title: "Fast Delivery",
    description: "Get your food delivered hot and fresh within 30-45 minutes",
    color: "var(--primary)",
  },
  {
    icon: FiShield,
    title: "Safe & Secure",
    description: "Contactless delivery with complete safety protocols",
    color: "var(--accent-green)",
  },
  {
    icon: FiClock,
    title: "Live Tracking",
    description: "Track your order in real-time from kitchen to doorstep",
    color: "var(--accent-yellow)",
  },
  {
    icon: FiAward,
    title: "Best Quality",
    description: "Premium ingredients and top-rated restaurants only",
    color: "var(--accent-red)",
  },
];

export default function Features() {
  return (
    <section className="section" style={{ background: "var(--bg-secondary)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 className="section-title">Why Choose Us?</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            We take pride in delivering the best food experience
          </p>
        </div>

        <div className="grid grid-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card"
              style={{
                padding: "40px 30px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  background: `${feature.color}20`,
                  borderRadius: "var(--radius-lg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 24px",
                }}
              >
                <feature.icon size={32} color={feature.color} />
              </div>
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: 600,
                  marginBottom: "12px",
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  fontSize: "15px",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                }}
              >
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
