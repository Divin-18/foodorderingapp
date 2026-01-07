"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const categories = [
  {
    name: "Burgers",
    emoji: "🍔",
    slug: "burgers",
    count: 24,
    color: "rgba(255, 107, 53, 0.2)",
  },
  {
    name: "Pizza",
    emoji: "🍕",
    slug: "pizza",
    count: 18,
    color: "rgba(253, 203, 110, 0.2)",
  },
  {
    name: "Sushi",
    emoji: "🍣",
    slug: "sushi",
    count: 32,
    color: "rgba(0, 184, 148, 0.2)",
  },
  {
    name: "Desserts",
    emoji: "🍰",
    slug: "desserts",
    count: 15,
    color: "rgba(255, 182, 193, 0.3)",
  },
  {
    name: "Mexican",
    emoji: "🌮",
    slug: "mexican",
    count: 21,
    color: "rgba(255, 107, 53, 0.2)",
  },
  {
    name: "Chinese",
    emoji: "🥡",
    slug: "chinese",
    count: 28,
    color: "rgba(214, 48, 49, 0.2)",
  },
];

export default function Categories() {
  return (
    <section className="section" style={{ background: "var(--bg-secondary)" }}>
      <div className="container">
        <div
          className="flex-between"
          style={{ marginBottom: "48px", flexWrap: "wrap", gap: "16px" }}
        >
          <div>
            <h2 className="section-title">Popular Categories</h2>
            <p className="section-subtitle">
              Explore our wide variety of cuisines
            </p>
          </div>
          <Link href="/menu" className="btn btn-outline">
            View All <FiArrowRight size={18} />
          </Link>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "20px",
          }}
        >
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              href={`/menu?category=${category.slug}`}
              style={{ textDecoration: "none" }}
            >
              <div
                className="card"
                style={{
                  padding: "32px 24px",
                  textAlign: "center",
                  cursor: "pointer",
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    background: category.color,
                    borderRadius: "var(--radius-lg)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "40px",
                    margin: "0 auto 16px",
                    transition: "transform 0.3s ease",
                  }}
                >
                  {category.emoji}
                </div>
                <h3
                  style={{
                    fontSize: "18px",
                    fontWeight: 600,
                    marginBottom: "4px",
                    color: "var(--text-primary)",
                  }}
                >
                  {category.name}
                </h3>
                <p style={{ fontSize: "14px", color: "var(--text-muted)" }}>
                  {category.count} items
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
