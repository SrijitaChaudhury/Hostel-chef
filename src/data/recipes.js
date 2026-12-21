import s1 from "../assets/maggi/1.png";
import s2 from "../assets/maggi/2.png";
import s3 from "../assets/maggi/3.png";
import s4 from "../assets/maggi/4.png";

export const recipes = [
  {
    id: "maggi",
    name: "Maggi Upgrade",
    stages: [
      { title: "Boil", text: "Boil water in your kettle or pan.", image: s1, bg: "#F4D58D",ingredients: ["noodles"] },
      { title: "Masala", text: "Add the tastemaker and a pinch of chilli.", image: s2, bg: "#E8A33D",ingredients: ["masala", "chilli-flakes"] },
      { title: "Egg in", text: "Crack an egg in and stir for a minute.", image: s3, bg: "#C8742B",ingredients: ["egg"] },
      { title: "Ready", text: "Rest it for 1 minute, then eat.", image: s4, bg: "#5A2E12" },
    ],
  },
];