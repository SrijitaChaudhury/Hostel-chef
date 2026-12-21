import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Ingredients from "./Ingredients";

// Picks dark or light text automatically based on background brightness
function getTextColor(hex) {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return "#1F140A";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 135 ? "#2B180A" : "#FFF6E5";
}

export default function RecipeStory({ recipe, onBack }) {
  const [i, setI] = useState(0);
  const stages = recipe.stages;
  const stage = stages[i];
  const last = stages.length - 1;
  const textColor = stage.ink ?? getTextColor(stage.bg);

  // Let users navigate with Left / Right arrow keys
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") setI((prev) => Math.min(prev + 1, last));
      if (e.key === "ArrowLeft") setI((prev) => Math.max(prev - 1, 0));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [last]);

  return (
    <motion.section
      className="story"
      animate={{ backgroundColor: stage.bg, color: textColor }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      <header className="story-header">
        <span className="story-brand">Hostel Chef</span>
        <div className="story-meta">
          <span>{recipe.name}</span>
          <span>
            0{i + 1} / 0{stages.length}
          </span>
        </div>
      </header>

      <main className="story-main">
        <AnimatePresence mode="wait">
          <motion.h1
            key={`title-${i}`}
            className="story-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
             <button className="back" onClick={onBack}>← All recipes</button>
            {stage.title}
          </motion.h1>
        </AnimatePresence>

        <div className="story-stage-frame">
          <AnimatePresence mode="wait">
            <motion.img
              key={`img-${i}`}
              className="story-image"
              src={stage.image}
              alt={stage.title}
              initial={{ opacity: 0, scale: 0.8, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.08, rotate: 4 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            />
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={`text-${i}`}
            className="story-text"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {stage.text}
          </motion.p>
          <Ingredients key={i} items={stage.ingredients} />
        </AnimatePresence>
      </main>

      <nav className="story-controls" aria-label="Recipe steps">
        <button
          className="story-btn"
          disabled={i === 0}
          onClick={() => setI(i - 1)}
        >
          Back
        </button>

        <div className="story-dots" role="tablist" aria-label="Jump to step">
          {stages.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={idx === i}
              aria-label={`Step ${idx + 1}: ${s.title}`}
              className={`story-dot ${idx === i ? "is-active" : ""}`}
              onClick={() => setI(idx)}
            />
          ))}
        </div>

        <button
          className="story-btn"
          disabled={i === last}
          onClick={() => setI(i + 1)}
        >
          Next
        </button>
      </nav>
    </motion.section>
  );
}