export const substitutions = {
  noodles: {
    name: "Instant noodles",
    icon: "🍜",
    swaps: [
      { name: "Any other instant noodles", how: "Same cooking time, use its own masala." },
      { name: "Vermicelli (seviyan)", how: "Cooks in about 3 minutes, add extra masala." },
    ],
  },
  masala: {
    name: "Masala packet",
    icon: "🧂",
    swaps: [
      { name: "Salt + red chilli powder + chaat masala", how: "Half a teaspoon of each, adjust to taste." },
      { name: "Stock cube", how: "Crumble half a cube into the water, then add salt if needed." },
    ],
  },
  "chilli-flakes": {
    name: "Chilli flakes",
    icon: "🌶️",
    swaps: [
      { name: "Chopped green chilli", how: "One small chilli, finely chopped." },
      { name: "Black pepper", how: "A pinch, it gives heat without the red colour." },
    ],
  },
  egg: {
    name: "Egg",
    icon: "🥚",
    swaps: [
      { name: "Cheese slice", how: "Tear it in at the end, it melts into a creamy broth." },
      { name: "Paneer or tofu cubes", how: "Add with the noodles so they warm through." },
      { name: "Just skip it", how: "Add peanuts or sev on top for crunch." },
    ],
  },
};