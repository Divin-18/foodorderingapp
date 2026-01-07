"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiMapPin, FiCreditCard, FiCheck, FiArrowLeft } from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, getTax, getDeliveryFee, getTotal, clearCart } =
    useCartStore();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const [address, setAddress] = useState({
    street: "",
    city: "",
    state: "",
    zipCode: "",
    instructions: "",
  });

  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");

  const handlePlaceOrder = async () => {
    setIsLoading(true);

    try {
      // Simulate order placement
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success("Order placed successfully!");
      clearCart();
      router.push("/order-confirmation");
    } catch (error) {
      toast.error("Failed to place order");
    } finally {
      setIsLoading(false);
    }
  };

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
            Add items to proceed with checkout
          </p>
          <Link href="/menu" className="btn btn-primary">
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{ paddingTop: "120px", minHeight: "100vh", paddingBottom: "60px" }}
    >
      <div className="container">
        <Link
          href="/cart"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "var(--text-secondary)",
            textDecoration: "none",
            marginBottom: "24px",
          }}
        >
          <FiArrowLeft size={18} /> Back to Cart
        </Link>

        <h1 style={{ fontSize: "36px", fontWeight: 700, marginBottom: "40px" }}>
          <span
            style={{
              background: "var(--gradient-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Checkout
          </span>
        </h1>

        {/* Progress Steps */}
        <div style={{ display: "flex", gap: "40px", marginBottom: "48px" }}>
          {[
            { num: 1, label: "Delivery" },
            { num: 2, label: "Payment" },
            { num: 3, label: "Review" },
          ].map((s) => (
            <div
              key={s.num}
              style={{ display: "flex", alignItems: "center", gap: "12px" }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 600,
                  background:
                    step >= s.num
                      ? "var(--gradient-primary)"
                      : "var(--bg-tertiary)",
                  color: step >= s.num ? "white" : "var(--text-muted)",
                }}
              >
                {step > s.num ? <FiCheck size={18} /> : s.num}
              </div>
              <span
                style={{
                  fontWeight: 500,
                  color:
                    step >= s.num ? "var(--text-primary)" : "var(--text-muted)",
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 380px",
            gap: "40px",
          }}
        >
          {/* Main Content */}
          <div>
            {step === 1 && (
              <div className="card" style={{ padding: "32px" }}>
                <h2
                  style={{
                    fontSize: "20px",
                    fontWeight: 600,
                    marginBottom: "24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <FiMapPin size={22} color="var(--primary)" /> Delivery Address
                </h2>
                <div style={{ display: "grid", gap: "20px" }}>
                  <input
                    className="input"
                    placeholder="Street Address"
                    value={address.street}
                    onChange={(e) =>
                      setAddress({ ...address, street: e.target.value })
                    }
                  />
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "16px",
                    }}
                  >
                    <input
                      className="input"
                      placeholder="City"
                      value={address.city}
                      onChange={(e) =>
                        setAddress({ ...address, city: e.target.value })
                      }
                    />
                    <input
                      className="input"
                      placeholder="State"
                      value={address.state}
                      onChange={(e) =>
                        setAddress({ ...address, state: e.target.value })
                      }
                    />
                  </div>
                  <input
                    className="input"
                    placeholder="ZIP Code"
                    value={address.zipCode}
                    onChange={(e) =>
                      setAddress({ ...address, zipCode: e.target.value })
                    }
                  />
                  <textarea
                    className="input"
                    placeholder="Delivery Instructions (optional)"
                    rows={3}
                    style={{ resize: "none" }}
                    value={address.instructions}
                    onChange={(e) =>
                      setAddress({ ...address, instructions: e.target.value })
                    }
                  />
                </div>
                <button
                  className="btn btn-primary"
                  style={{ marginTop: "24px", width: "100%" }}
                  onClick={() => setStep(2)}
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="card" style={{ padding: "32px" }}>
                <h2
                  style={{
                    fontSize: "20px",
                    fontWeight: 600,
                    marginBottom: "24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <FiCreditCard size={22} color="var(--primary)" /> Payment
                  Method
                </h2>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "16px",
                  }}
                >
                  {(["card", "cash"] as const).map((method) => (
                    <button
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      style={{
                        padding: "20px",
                        borderRadius: "var(--radius-md)",
                        border:
                          paymentMethod === method
                            ? "2px solid var(--primary)"
                            : "1px solid rgba(255,255,255,0.1)",
                        background:
                          paymentMethod === method
                            ? "rgba(255, 107, 53, 0.1)"
                            : "var(--bg-tertiary)",
                        cursor: "pointer",
                        textAlign: "left",
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                      }}
                    >
                      <div style={{ fontSize: "28px" }}>
                        {method === "card" ? "💳" : "💵"}
                      </div>
                      <div>
                        <div
                          style={{
                            fontWeight: 600,
                            color: "var(--text-primary)",
                          }}
                        >
                          {method === "card"
                            ? "Credit/Debit Card"
                            : "Cash on Delivery"}
                        </div>
                        <div
                          style={{
                            fontSize: "14px",
                            color: "var(--text-muted)",
                          }}
                        >
                          {method === "card"
                            ? "Pay securely online"
                            : "Pay when you receive"}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <div
                  style={{ display: "flex", gap: "16px", marginTop: "24px" }}
                >
                  <button
                    className="btn btn-secondary"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </button>
                  <button
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                    onClick={() => setStep(3)}
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="card" style={{ padding: "32px" }}>
                <h2
                  style={{
                    fontSize: "20px",
                    fontWeight: 600,
                    marginBottom: "24px",
                  }}
                >
                  Review Your Order
                </h2>
                <div
                  style={{
                    marginBottom: "24px",
                    padding: "16px",
                    background: "var(--bg-tertiary)",
                    borderRadius: "var(--radius-md)",
                  }}
                >
                  <div style={{ fontWeight: 600, marginBottom: "8px" }}>
                    Delivery Address
                  </div>
                  <div
                    style={{ color: "var(--text-secondary)", fontSize: "14px" }}
                  >
                    {address.street}, {address.city}, {address.state}{" "}
                    {address.zipCode}
                  </div>
                </div>
                <div
                  style={{
                    marginBottom: "24px",
                    padding: "16px",
                    background: "var(--bg-tertiary)",
                    borderRadius: "var(--radius-md)",
                  }}
                >
                  <div style={{ fontWeight: 600, marginBottom: "8px" }}>
                    Payment Method
                  </div>
                  <div
                    style={{ color: "var(--text-secondary)", fontSize: "14px" }}
                  >
                    {paymentMethod === "card"
                      ? "Credit/Debit Card"
                      : "Cash on Delivery"}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "16px" }}>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setStep(2)}
                  >
                    Back
                  </button>
                  <button
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                    onClick={handlePlaceOrder}
                    disabled={isLoading}
                  >
                    {isLoading ? "Placing Order..." : "Place Order"}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div
            className="card"
            style={{
              padding: "28px",
              height: "fit-content",
              position: "sticky",
              top: "120px",
            }}
          >
            <h3
              style={{
                fontSize: "18px",
                fontWeight: 600,
                marginBottom: "20px",
              }}
            >
              Order Summary
            </h3>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                marginBottom: "20px",
              }}
            >
              {items.map((item) => (
                <div
                  key={item.menuItem._id}
                  style={{ display: "flex", gap: "12px", alignItems: "center" }}
                >
                  <div
                    style={{
                      width: "50px",
                      height: "50px",
                      borderRadius: "8px",
                      overflow: "hidden",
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
                    <div style={{ fontSize: "14px", fontWeight: 500 }}>
                      {item.menuItem.name}
                    </div>
                    <div
                      style={{ fontSize: "13px", color: "var(--text-muted)" }}
                    >
                      x{item.quantity}
                    </div>
                  </div>
                  <div style={{ fontWeight: 600 }}>
                    ${item.subtotal.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.1)",
                paddingTop: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "14px",
                }}
              >
                <span style={{ color: "var(--text-secondary)" }}>Subtotal</span>
                <span>${getSubtotal().toFixed(2)}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "14px",
                }}
              >
                <span style={{ color: "var(--text-secondary)" }}>Tax</span>
                <span>${getTax().toFixed(2)}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "14px",
                }}
              >
                <span style={{ color: "var(--text-secondary)" }}>Delivery</span>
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
                marginTop: "16px",
                paddingTop: "16px",
                borderTop: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <span style={{ fontSize: "16px", fontWeight: 600 }}>Total</span>
              <span
                style={{
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "var(--primary)",
                }}
              >
                ${getTotal().toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
