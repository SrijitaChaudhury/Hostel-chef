import { motion } from "framer-motion";
import { recipes } from "./data/recipes";

export default function Home({ onOpen }) {
  return (
    <main className="home">
      <header className="home-hero">
        <p className="brand">Hostel Chef</p>
        <h1>COOK MORE.<br />WITH LESS.</h1>
        <p>Hostel-friendly recipes with swaps for what you don't have.</p>
      </header>

      <section className="grid">
        {recipes.map((r, k) => {
          const last = r.stages[r.stages.length - 1];
          return (
            <motion.button
              key={r.id}
              className="card"
              style={{ backgroundColor: r.cardBg || last.bg }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * k, duration: 0.5 }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onOpen(r.id)}
            >
              <img src={last.image} alt={r.name} />
              <h2>{r.name}</h2>
              <p>{r.tagline}</p>
              <span className="meta">{r.time} · {r.equipment}</span>
            </motion.button>
          );
        })}
      </section>
    </main>
  );
}