"use client";

import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from "react-icons/fi";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast.success("Message sent successfully!");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsLoading(false);
  };

  return (
    <div style={{ paddingTop: "120px", minHeight: "100vh" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h1
            style={{ fontSize: "42px", fontWeight: 700, marginBottom: "12px" }}
          >
            Get in{" "}
            <span
              style={{
                background: "var(--gradient-primary)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Touch
            </span>
          </h1>
          <p
            style={{
              color: "var(--text-secondary)",
              fontSize: "18px",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Have questions or feedback? We'd love to hear from you!
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
            marginBottom: "80px",
          }}
        >
          {/* Contact Info */}
          <div>
            <h2
              style={{
                fontSize: "24px",
                fontWeight: 600,
                marginBottom: "32px",
              }}
            >
              Contact Information
            </h2>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "24px" }}
            >
              {[
                {
                  icon: FiMapPin,
                  title: "Address",
                  content: "123 Food Street, Flavor Town, FT 12345",
                },
                { icon: FiPhone, title: "Phone", content: "+1 (555) 123-4567" },
                {
                  icon: FiMail,
                  title: "Email",
                  content: "hello@tastybites.com",
                },
                {
                  icon: FiClock,
                  title: "Hours",
                  content: "Mon-Sun: 10:00 AM - 11:00 PM",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    gap: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: "50px",
                      height: "50px",
                      background: "rgba(255, 107, 53, 0.15)",
                      borderRadius: "var(--radius-md)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <item.icon size={22} color="var(--primary)" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: "4px" }}>
                      {item.title}
                    </div>
                    <div style={{ color: "var(--text-secondary)" }}>
                      {item.content}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="card" style={{ padding: "40px" }}>
            <h2
              style={{
                fontSize: "24px",
                fontWeight: 600,
                marginBottom: "24px",
              }}
            >
              Send us a Message
            </h2>
            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "16px",
                }}
              >
                <input
                  className="input"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
                <input
                  className="input"
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>
              <input
                className="input"
                placeholder="Subject"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                required
              />
              <textarea
                className="input"
                placeholder="Your Message"
                rows={5}
                style={{ resize: "none" }}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                required
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isLoading}
              >
                {isLoading ? "Sending..." : "Send Message"} <FiSend size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
