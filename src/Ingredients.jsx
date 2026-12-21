import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { substitutions } from "./data/substitutions";

export default function Ingredients({ items }) {
  const [open, setOpen] = useState(null);
  if (!items || items.length === 0) return null;

  const current = open ? substitutions[open] : null;

  return (
    <div className="ingredients">
      <div className="chips">
        {items.map((id) => (
          <button
            key={id}
            className={open === id ? "chip active" : "chip"}
            onClick={() => setOpen(open === id ? null : id)}
          >
            {substitutions[id].icon} {substitutions[id].name}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            key={open}
            className="swap-panel"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
          >
            <h3>Don't have {current.name.toLowerCase()}? Use:</h3>
            <ul>
              {current.swaps.map((s) => (
                <li key={s.name}>
                  <strong>{s.name}</strong>
                  <span>{s.how}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}