"use client";

import { FiAward, FiHeart, FiUsers, FiTruck } from "react-icons/fi";

const stats = [
  { icon: FiUsers, value: "50K+", label: "Happy Customers" },
  { icon: FiTruck, value: "100K+", label: "Orders Delivered" },
  { icon: FiAward, value: "500+", label: "Restaurant Partners" },
  { icon: FiHeart, value: "4.9", label: "Average Rating" },
];

const team = [
  { name: "Sarah Johnson", role: "CEO & Founder", emoji: "👩‍💼" },
  { name: "Mike Chen", role: "Head Chef", emoji: "👨‍🍳" },
  { name: "Emily Brown", role: "Operations Manager", emoji: "👩‍💻" },
  { name: "David Wilson", role: "Delivery Lead", emoji: "🚴" },
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: "120px", minHeight: "100vh" }}>
      <div className="container">
        {/* Hero */}
        <div style={{ textAlign: "center", marginBottom: "80px" }}>
          <h1
            style={{ fontSize: "48px", fontWeight: 700, marginBottom: "20px" }}
          >
            About{" "}
            <span
              style={{
                background: "var(--gradient-primary)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              TastyBites
            </span>
          </h1>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "18px",
              maxWidth: "700px",
              margin: "0 auto",
              lineHeight: 1.8,
            }}
          >
            We're on a mission to bring the best food from your favorite
            restaurants right to your doorstep. Fresh ingredients, amazing
            flavors, and lightning-fast delivery - that's the TastyBites
            promise.
          </p>
        </div>

        {/* Story Section */}
        <div className="card" style={{ padding: "60px", marginBottom: "80px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "60px",
              alignItems: "center",
            }}
          >
            <div style={{ fontSize: "150px", textAlign: "center" }}>🍔🍕🍣</div>
            <div>
              <h2
                style={{
                  fontSize: "32px",
                  fontWeight: 600,
                  marginBottom: "20px",
                }}
              >
                Our Story
              </h2>
              <p
                style={{
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  marginBottom: "16px",
                }}
              >
                Founded in 2020, TastyBites started with a simple idea: everyone
                deserves access to great food without leaving their home. What
                began as a small operation with just five restaurant partners
                has grown into the city's most trusted food delivery service.
              </p>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8 }}>
                Today, we partner with over 500 restaurants and have delivered
                more than 100,000 meals to hungry customers. But we're just
                getting started. Our vision is to make every meal a celebration.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "24px",
            marginBottom: "80px",
          }}
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="card"
              style={{ padding: "40px", textAlign: "center" }}
            >
              <div
                style={{
                  width: "70px",
                  height: "70px",
                  background: "rgba(255, 107, 53, 0.15)",
                  borderRadius: "var(--radius-lg)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 20px",
                }}
              >
                <stat.icon size={30} color="var(--primary)" />
              </div>
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: 700,
                  background: "var(--gradient-primary)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  marginBottom: "8px",
                }}
              >
                {stat.value}
              </div>
              <div style={{ color: "var(--text-secondary)" }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Team */}
        <div style={{ marginBottom: "80px" }}>
          <h2
            style={{
              fontSize: "32px",
              fontWeight: 600,
              textAlign: "center",
              marginBottom: "48px",
            }}
          >
            Meet Our Team
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "24px",
            }}
          >
            {team.map((member, index) => (
              <div
                key={index}
                className="card"
                style={{ padding: "40px", textAlign: "center" }}
              >
                <div style={{ fontSize: "60px", marginBottom: "16px" }}>
                  {member.emoji}
                </div>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    marginBottom: "4px",
                  }}
                >
                  {member.name}
                </div>
                <div style={{ color: "var(--text-muted)", fontSize: "14px" }}>
                  {member.role}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div
          className="card"
          style={{
            padding: "60px",
            marginBottom: "60px",
            background: "var(--gradient-primary)",
          }}
        >
          <h2
            style={{
              fontSize: "32px",
              fontWeight: 600,
              textAlign: "center",
              marginBottom: "40px",
              color: "white",
            }}
          >
            Our Values
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "40px",
              textAlign: "center",
            }}
          >
            {[
              {
                emoji: "⚡",
                title: "Speed",
                desc: "Fast delivery without compromising quality",
              },
              {
                emoji: "🌟",
                title: "Quality",
                desc: "Only the best restaurants and freshest ingredients",
              },
              {
                emoji: "💚",
                title: "Care",
                desc: "We treat every order like it was for our family",
              },
            ].map((value, index) => (
              <div key={index}>
                <div style={{ fontSize: "48px", marginBottom: "16px" }}>
                  {value.emoji}
                </div>
                <div
                  style={{
                    fontSize: "20px",
                    fontWeight: 600,
                    marginBottom: "8px",
                    color: "white",
                  }}
                >
                  {value.title}
                </div>
                <div style={{ color: "rgba(255,255,255,0.85)" }}>
                  {value.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
