import s1 from "../assets/maggi/1.png";
import s2 from "../assets/maggi/2.png";
import s3 from "../assets/maggi/3.png";
import s4 from "../assets/maggi/4.png";
import p1 from "../assets/peanut-chaat/1.png";
import p2 from "../assets/peanut-chaat/2.png";
import p3 from "../assets/peanut-chaat/3.png";
import p4 from "../assets/peanut-chaat/4.png";
import p5 from "../assets/peanut-chaat/5.png";

export const recipes = [
  {
    id: "maggi",
    name: "Maggi Upgrade", tagline: "Kettle noodles, upgraded.",
time: "10 min",
equipment: "Kettle",
    stages: [
      { title: "Boil", text: "Boil water in your kettle or pan.", image: s1, bg: "#F4D58D",ingredients: ["noodles"] },
      { title: "Masala", text: "Add the tastemaker and a pinch of chilli.", image: s2, bg: "#E8A33D",ingredients: ["masala", "chilli-flakes"] },
      { title: "Egg in", text: "Crack an egg in and stir for a minute.", image: s3, bg: "#C8742B",ingredients: ["egg"] },
      { title: "Ready", text: "Rest it for 1 minute, then eat.", image: s4, bg: "#5A2E12" },
    ],
  },
    {
    id: "peanut-chaat",
    name: "Peanut Chaat", tagline: "Crunchy, tangy, zero cooking.",
time: "5 min",
equipment: "Just a bowl",
    stages: [
      { title: "Peanuts", text: "Tip a big handful of roasted peanuts into a bowl.", image: p1, bg: "#F2D9A6", ingredients: ["peanuts"] },
      { title: "Chop", text: "Finely chop an onion, a tomato and a green chilli.", image: p2, bg: "#F4A261", ingredients: ["onion", "tomato", "green-chilli"] },
      { title: "Toss", text: "Add the veggies and some chopped coriander, then toss.", image: p3, bg: "#E9C46A", ingredients: ["coriander"] },
      { title: "Tang", text: "Squeeze in half a lemon and sprinkle chaat masala.", image: p4, bg: "#B7D36B", ingredients: ["lemon", "chaat-masala"] },
      { title: "Ready", text: "Mix once more and eat right away so it stays crunchy.", image: p5, bg: "#F2B8A0" },
    ],
  },
];