"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiArrowLeft,
  FiShoppingBag,
} from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    getSubtotal,
    getTax,
    getDeliveryFee,
    getTotal,
  } = useCartStore();

  if (items.length === 0) {
    return (
      <div
        style={{ paddingTop: "150px", minHeight: "80vh", textAlign: "center" }}
      >
        <div className="container">
          <div style={{ fontSize: "80px", marginBottom: "24px" }}>🛒</div>
          <h2
            style={{ fontSize: "32px", fontWeight: 600, marginBottom: "12px" }}
          >
            Your cart is empty
          </h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: "32px" }}>
            Add some delicious items to get started
          </p>
          <Link href="/menu" className="btn btn-primary">
            <FiShoppingBag size={20} /> Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: "120px", minHeight: "100vh" }}>
      <div className="container">
        <Link
          href="/menu"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "var(--text-secondary)",
            textDecoration: "none",
            marginBottom: "24px",
          }}
        >
          <FiArrowLeft size={18} /> Continue Shopping
        </Link>

        <h1 style={{ fontSize: "36px", fontWeight: 700, marginBottom: "40px" }}>
          Shopping{" "}
          <span
            style={{
              background: "var(--gradient-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Cart
          </span>
          <span
            style={{
              fontSize: "18px",
              color: "var(--text-muted)",
              fontWeight: 400,
              marginLeft: "12px",
            }}
          >
            ({items.length} items)
          </span>
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 400px",
            gap: "40px",
          }}
        >
          {/* Cart Items */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            {items.map((item) => (
              <div
                key={item.menuItem._id}
                className="card"
                style={{
                  padding: "24px",
                  display: "flex",
                  gap: "20px",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "var(--radius-md)",
                    overflow: "hidden",
                    flexShrink: 0,
                    position: "relative",
                  }}
                >
                  <Image
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: 600,
                      marginBottom: "4px",
                    }}
                  >
                    {item.menuItem.name}
                  </h3>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "var(--text-muted)",
                      marginBottom: "12px",
                    }}
                  >
                    ${item.menuItem.price.toFixed(2)} each
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <button
                      onClick={() =>
                        updateQuantity(item.menuItem._id, item.quantity - 1)
                      }
                      style={{
                        width: "36px",
                        height: "36px",
                        background: "var(--bg-tertiary)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "var(--radius-sm)",
                        cursor: "pointer",
                        color: "var(--text-primary)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FiMinus size={16} />
                    </button>
                    <span
                      style={{
                        fontWeight: 600,
                        minWidth: "30px",
                        textAlign: "center",
                      }}
                    >
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.menuItem._id, item.quantity + 1)
                      }
                      style={{
                        width: "36px",
                        height: "36px",
                        background: "var(--gradient-primary)",
                        border: "none",
                        borderRadius: "var(--radius-sm)",
                        cursor: "pointer",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <FiPlus size={16} />
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div
                    style={{
                      fontSize: "20px",
                      fontWeight: 700,
                      color: "var(--primary)",
                      marginBottom: "12px",
                    }}
                  >
                    ${item.subtotal.toFixed(2)}
                  </div>
                  <button
                    onClick={() => removeItem(item.menuItem._id)}
                    style={{
                      background: "rgba(214, 48, 49, 0.1)",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: "var(--radius-sm)",
                      cursor: "pointer",
                      color: "var(--accent-red)",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "14px",
                    }}
                  >
                    <FiTrash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div
            className="card"
            style={{
              padding: "32px",
              height: "fit-content",
              position: "sticky",
              top: "120px",
            }}
          >
            <h3
              style={{
                fontSize: "20px",
                fontWeight: 600,
                marginBottom: "24px",
              }}
            >
              Order Summary
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                paddingBottom: "20px",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>Subtotal</span>
                <span>${getSubtotal().toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>Tax (8%)</span>
                <span>${getTax().toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>
                  Delivery Fee
                </span>
                <span
                  style={{
                    color:
                      getDeliveryFee() === 0
                        ? "var(--accent-green)"
                        : "inherit",
                  }}
                >
                  {getDeliveryFee() === 0
                    ? "FREE"
                    : `$${getDeliveryFee().toFixed(2)}`}
                </span>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "20px 0",
                marginBottom: "24px",
              }}
            >
              <span style={{ fontSize: "18px", fontWeight: 600 }}>Total</span>
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "var(--primary)",
                }}
              >
                ${getTotal().toFixed(2)}
              </span>
            </div>
            <Link
              href="/checkout"
              className="btn btn-primary"
              style={{ width: "100%", padding: "16px" }}
            >
              Proceed to Checkout
            </Link>
            <p
              style={{
                fontSize: "13px",
                color: "var(--text-muted)",
                textAlign: "center",
                marginTop: "16px",
              }}
            >
              Free delivery on orders over $35
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
