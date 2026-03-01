 import { useState } from "react";
import { products } from "./products";

const categories = ["All Product", "Living room", "Office", "Decor", "Kitchen", "Bath"];

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("All Product");

  const filtered =
    activeCategory === "All Product"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section style={styles.section}>
      
      <div style={styles.header}>
        <span style={styles.eyebrow}>Productos</span>
        <h2 style={styles.title}>BIKER RACING</h2>
        <p style={styles.subtitle}>BIKER RACING es una página dedicada a las motos Yamaha, donde encontrarás información, modelos, novedades y contenido para verdaderos apasionados de las dos ruedas.</p>
      </div>

      <div style={styles.tabs}>
        {categories.map((cat) => (
          <button
            key={cat}
            style={{
              ...styles.tab,
              ...(activeCategory === cat ? styles.tabActive : {}),
            }}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={styles.grid}>
        {filtered.map((product) => (
          <div key={product.id} style={styles.card}>
            <div style={styles.imageWrapper}>
              <img src={product.image} alt={product.name} style={styles.image} />
            </div>
            <div style={styles.info}>
              <h3 style={styles.productName}>{product.name}</h3>
              <p style={styles.description}>{product.description}</p>
              <div style={styles.divider} />
              <span style={styles.price}>${product.price.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600&family=Jost:wght@300;400;500&display=swap');
        button { cursor: pointer; border: none; background: none; font-family: inherit; }
      `}</style>
    </section>
  );
}

const styles = {
  section: {
    fontFamily: "'Jost', sans-serif",
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "60px 24px",
    background: "#fff",
  },
  header: {
    textAlign: "center",
    marginBottom: "36px",
  },
  eyebrow: {
    display: "block",
    fontSize: "11px",
    letterSpacing: "3px",
    textTransform: "uppercase",
    color: "#aaa",
    marginBottom: "10px",
  },
  title: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "42px",
    fontWeight: 600,
    margin: "0 0 12px",
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: "14px",
    color: "#888",
    fontWeight: 300,
    margin: 0,
  },
  tabs: {
    display: "flex",
    justifyContent: "center",
    gap: "8px",
    marginBottom: "40px",
    flexWrap: "wrap",
  },
  tab: {
    padding: "8px 20px",
    fontSize: "13px",
    color: "#666",
    borderRadius: "20px",
    transition: "all 0.2s ease",
    fontWeight: 400,
  },
  tabActive: {
    background: "#1a1a1a",
    color: "#fff",
    fontWeight: 500,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "24px",
  },
  card: {
    background: "#f8f6f1",
    borderRadius: "4px",
    overflow: "hidden",
    cursor: "pointer",
  },
  imageWrapper: {
    height: "220px",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  info: {
    padding: "16px",
    background: "#fff",
  },
  productName: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: "18px",
    fontWeight: 600,
    margin: "0 0 8px",
    color: "#1a1a1a",
    lineHeight: 1.3,
  },
  description: {
    fontSize: "12px",
    color: "#999",
    lineHeight: 1.6,
    margin: "0 0 12px",
    fontWeight: 300,
  },
  divider: {
    width: "30px",
    height: "1px",
    background: "#ddd",
    margin: "12px 0",
  },
  price: {
    color: "#c0392b",
    fontWeight: 500,
    fontSize: "15px",
  },
};

 