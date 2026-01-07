"use client";

import Link from "next/link";
import { FiCheck, FiClock, FiMapPin } from "react-icons/fi";

export default function OrderConfirmationPage() {
  const orderNumber = `ORD-${Date.now()}-0001`;
  const estimatedTime = "30-45 minutes";

  return (
    <div
      style={{ paddingTop: "150px", minHeight: "80vh", paddingBottom: "60px" }}
    >
      <div
        className="container"
        style={{ maxWidth: "600px", textAlign: "center" }}
      >
        <div
          style={{
            width: "100px",
            height: "100px",
            background: "rgba(0, 184, 148, 0.2)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 32px",
          }}
        >
          <FiCheck size={50} color="var(--accent-green)" />
        </div>

        <h1 style={{ fontSize: "36px", fontWeight: 700, marginBottom: "12px" }}>
          Order Confirmed!
        </h1>
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "18px",
            marginBottom: "40px",
          }}
        >
          Thank you for your order. We're preparing your delicious food!
        </p>

        <div
          className="card"
          style={{ padding: "32px", marginBottom: "32px", textAlign: "left" }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "24px",
              paddingBottom: "24px",
              borderBottom: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "14px",
                  color: "var(--text-muted)",
                  marginBottom: "4px",
                }}
              >
                Order Number
              </div>
              <div
                style={{
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "var(--primary)",
                }}
              >
                {orderNumber}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div
                style={{
                  fontSize: "14px",
                  color: "var(--text-muted)",
                  marginBottom: "4px",
                }}
              >
                Status
              </div>
              <span className="badge badge-success">Confirmed</span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minWidth: "200px",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "rgba(255, 107, 53, 0.2)",
                  borderRadius: "var(--radius-md)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FiClock size={24} color="var(--primary)" />
              </div>
              <div>
                <div style={{ fontSize: "14px", color: "var(--text-muted)" }}>
                  Estimated Delivery
                </div>
                <div style={{ fontWeight: 600 }}>{estimatedTime}</div>
              </div>
            </div>
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                gap: "12px",
                minWidth: "200px",
              }}
            >
              <div
                style={{
                  width: "50px",
                  height: "50px",
                  background: "rgba(0, 184, 148, 0.2)",
                  borderRadius: "var(--radius-md)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FiMapPin size={24} color="var(--accent-green)" />
              </div>
              <div>
                <div style={{ fontSize: "14px", color: "var(--text-muted)" }}>
                  Delivery Address
                </div>
                <div style={{ fontWeight: 600 }}>Your saved address</div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <Link href="/orders" className="btn btn-primary">
            Track Order
          </Link>
          <Link href="/menu" className="btn btn-secondary">
            Order More
          </Link>
        </div>
      </div>
    </div>
  );
}
