"use client";

import Image from "next/image";
import { FiStar, FiClock, FiPlus, FiHeart } from "react-icons/fi";
import { MenuItem } from "@/types";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(item, 1);
    toast.success(`${item.name} added to cart!`, {
      style: {
        background: "var(--bg-tertiary)",
        color: "var(--text-primary)",
        border: "1px solid rgba(255, 107, 53, 0.3)",
      },
      iconTheme: {
        primary: "var(--primary)",
        secondary: "white",
      },
    });
  };

  const discount = item.originalPrice
    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
    : 0;

  return (
    <div
      className="card"
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Image Container */}
      <div
        style={{
          position: "relative",
          height: "220px",
          overflow: "hidden",
        }}
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          style={{
            objectFit: "cover",
            transition: "transform 0.5s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        />

        {/* Gradient Overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "50%",
            background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
          }}
        />

        {/* Badges */}
        <div
          style={{
            position: "absolute",
            top: "12px",
            left: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {discount > 0 && (
            <span className="badge badge-primary" style={{ fontSize: "11px" }}>
              {discount}% OFF
            </span>
          )}
          {item.isFeatured && (
            <span className="badge badge-warning" style={{ fontSize: "11px" }}>
              Featured
            </span>
          )}
          {item.isVegetarian && (
            <span className="badge badge-success" style={{ fontSize: "11px" }}>
              🌱 Veg
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            width: "40px",
            height: "40px",
            background: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(10px)",
            border: "none",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "white",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "var(--accent-red)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(0, 0, 0, 0.5)";
          }}
        >
          <FiHeart size={18} />
        </button>

        {/* Prep Time */}
        <div
          style={{
            position: "absolute",
            bottom: "12px",
            left: "12px",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            color: "white",
            fontSize: "13px",
          }}
        >
          <FiClock size={14} />
          <span>{item.preparationTime} min</span>
        </div>

        {/* Spicy Level */}
        {item.spicyLevel > 0 && (
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              right: "12px",
              fontSize: "16px",
            }}
          >
            {"🌶️".repeat(item.spicyLevel)}
          </div>
        )}
      </div>

      {/* Content */}
      <div
        style={{
          padding: "20px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Rating */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            marginBottom: "8px",
          }}
        >
          <FiStar
            size={14}
            fill="var(--accent-yellow)"
            color="var(--accent-yellow)"
          />
          <span style={{ fontSize: "14px", fontWeight: 600 }}>
            {item.rating.toFixed(1)}
          </span>
          <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
            ({item.numReviews} reviews)
          </span>
        </div>

        {/* Title */}
        <h3
          style={{
            fontSize: "18px",
            fontWeight: 600,
            marginBottom: "8px",
            lineHeight: 1.3,
          }}
        >
          {item.name}
        </h3>

        {/* Description */}
        <p
          style={{
            fontSize: "14px",
            color: "var(--text-secondary)",
            marginBottom: "16px",
            flex: 1,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {item.description}
        </p>

        {/* Price and Add Button */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 700,
                color: "var(--primary)",
              }}
            >
              ${item.price.toFixed(2)}
            </span>
            {item.originalPrice && (
              <span
                style={{
                  fontSize: "14px",
                  color: "var(--text-muted)",
                  textDecoration: "line-through",
                  marginLeft: "8px",
                }}
              >
                ${item.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            style={{
              width: "44px",
              height: "44px",
              background: "var(--gradient-primary)",
              border: "none",
              borderRadius: "var(--radius-full)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "white",
              transition: "all 0.3s ease",
              boxShadow: "var(--shadow-md)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.1)";
              e.currentTarget.style.boxShadow = "var(--shadow-glow)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "var(--shadow-md)";
            }}
          >
            <FiPlus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
