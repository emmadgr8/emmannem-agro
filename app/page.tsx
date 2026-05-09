"use client";

import { useState } from "react";

export default function EmmannemAgro() {
  const [page, setPage] = useState("home");

  const openWhatsApp = () => {
    const message =
      "Hello, I want to request a quote for your agro products.";
    window.open(
      `https://wa.me/2348066628009?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  if (page === "privacy") {
    return (
      <div style={{ padding: 40 }}>
        <h1>Privacy Policy</h1>
        <p>
          We collect customer information only for responding to inquiries and
          processing business requests.
        </p>
        <button onClick={() => setPage("home")}>Back</button>
      </div>
    );
  }

  if (page === "terms") {
    return (
      <div style={{ padding: 40 }}>
        <h1>Terms & Conditions</h1>
        <p>
          Prices and availability may change based on market conditions and
          logistics.
        </p>
        <button onClick={() => setPage("home")}>Back</button>
      </div>
    );
  }

  return (
    <main
      style={{
        fontFamily: "Arial",
        background: "#f3fdf4",
        minHeight: "100vh",
      }}
    >
      <header
        style={{
          background: "#166534",
          color: "white",
          padding: 20,
          textAlign: "center",
        }}
      >
        <h1>Emmannem Agro Business</h1>
        <p>Premium Agro Commodity Supplier</p>
      </header>

      <section style={{ textAlign: "center", padding: 40 }}>
        <h2>Reliable Supply of Palm Oil, Garri & Rice</h2>
        <p>Trusted sourcing and bulk delivery across Nigeria.</p>

        <button
          onClick={openWhatsApp}
          style={{
            marginTop: 20,
            padding: "12px 20px",
            background: "#166534",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Request Quote on WhatsApp
        </button>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: 20,
          padding: 40,
        }}
      >
        {["Palm Oil", "Garri", "Rice"].map((item) => (
          <div
            key={item}
            style={{
              background: "white",
              padding: 20,
              borderRadius: 10,
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{item}</h3>
            <p>High-quality {item} available in bulk supply.</p>

            <button
              onClick={openWhatsApp}
              style={{
                marginTop: 10,
                padding: "10px 15px",
                background: "#166534",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Request Quote
            </button>
          </div>
        ))}
      </section>

      <section style={{ padding: 40, textAlign: "center" }}>
        <h2>Contact Us</h2>
        <p>Location: Ubah Mbaoma, Emii</p>
        <p>Phone: 08066628009 | 0810452526</p>
      </section>

      <footer
        style={{
          background: "#166534",
          color: "white",
          textAlign: "center",
          padding: 20,
        }}
      >
        <button
          onClick={() => setPage("privacy")}
          style={{ marginRight: 10 }}
        >
          Privacy Policy
        </button>

        <button onClick={() => setPage("terms")}>
          Terms & Conditions
        </button>

        <p style={{ marginTop: 10 }}>
          © 2026 Emmannem Agro Business
        </p>
      </footer>
    </main>
  );
}