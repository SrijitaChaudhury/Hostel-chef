import s1 from "../assets/maggi/1.png";
import s2 from "../assets/maggi/2.png";
import s3 from "../assets/maggi/3.png";
import s4 from "../assets/maggi/4.png";
import p1 from "../assets/peanut-chaat/1.png";
import p2 from "../assets/peanut-chaat/2.png";
import p3 from "../assets/peanut-chaat/3.png";
import p4 from "../assets/peanut-chaat/4.png";
import p5 from "../assets/peanut-chaat/5.png";
import o1 from "../assets/instant-oatmeal/1.png";
import o2 from "../assets/instant-oatmeal/2.png";
import o3 from "../assets/instant-oatmeal/3.png";
import o4 from "../assets/instant-oatmeal/4.png";
import o5 from "../assets/instant-oatmeal/5.png";
import w1 from "../assets/sandwich/1.jpeg";
import w2 from "../assets/sandwich/2.jpeg";
import w3 from "../assets/sandwich/3.jpeg";
import w4 from "../assets/sandwich/4.jpeg";
import w5 from "../assets/sandwich/5.jpeg";
import m1 from "../assets/instant-mash/1.png";
import m2 from "../assets/instant-mash/2.png";
import m3 from "../assets/instant-mash/3.png";
import m4 from "../assets/instant-mash/4.png";
import m5 from "../assets/instant-mash/5.png";
import g1 from "../assets/garden-salad/1.png";
import g2 from "../assets/garden-salad/2.png";
import g3 from "../assets/garden-salad/3.png";
import g4 from "../assets/garden-salad/4.png";
import g5 from "../assets/garden-salad/5.png";
import f1 from "../assets/veggie-stir-fry/1.png";
import f2 from "../assets/veggie-stir-fry/2.png";
import f3 from "../assets/veggie-stir-fry/3.png";
import f4 from "../assets/veggie-stir-fry/4.png";
import f5 from "../assets/veggie-stir-fry/5.png";
import r1 from "../assets/elevated-ramen/1.png";
import r2 from "../assets/elevated-ramen/2.png";
import r3 from "../assets/elevated-ramen/3.png";
import r4 from "../assets/elevated-ramen/4.png";
import r5 from "../assets/elevated-ramen/5.png";
import e1 from "../assets/omelette/1.png";
import e2 from "../assets/omelette/2.png";
import e3 from "../assets/omelette/3.png";
import e4 from "../assets/omelette/4.png";
import e5 from "../assets/omelette/5.png";

export const recipes = [
  {
    id: "maggi",
    name: "Maggi Upgrade", cardBg: "#dfaf41", tagline: "Kettle noodles, upgraded.",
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
    {
    id: "instant-oatmeal",
    name: "Instant Oatmeal",
    tagline: "Packet, bowl, hot water.",
    time: "5 min",
    equipment: "Kettle + bowl",
    stages: [
      { title: "Packet", text: "Tip an instant oatmeal packet into a bowl or container.", image: o1, bg: "#EADBC0", ingredients: ["oats"] },
      { title: "Pour", text: "Pour in hot water up to the level your packet says.", image: o2, bg: "#D8A56A", ingredients: ["hot-water"] },
      { title: "Stir", text: "Stir well and let it sit for a couple of minutes to thicken.", image: o3, bg: "#E3B77E" },
      { title: "Top it", text: "Add a spoon of yoghurt and some chopped fruit.", image: o4, bg: "#F2A7A0", ingredients: ["yoghurt", "fruit"] },
      { title: "Ready", text: "Mix it up and eat while it's warm.", image: o5, bg: "#F6E1A8" },
    ],
  },
    {
    id: "sandwich",
    name: "Veg Cheese Sandwich",
    tagline: "Make it fresh or pack it for the day.",
    time: "5 min",
    equipment: "Just a knife",
    stages: [
      { title: "Bread", text: "Lay out two slices of bread on a clean plate or paper.", image: w1, bg: "#E6C89A", ingredients: ["bread"] },
      { title: "Spread", text: "Spread butter or a spread on both slices, right to the edges.", image: w2, bg: "#F3D36B", ingredients: ["spread"] },
      { title: "Cheese", text: "Add a slice of cheese. Putting it next to the bread keeps veggies from making it soggy.", image: w3, bg: "#F2A93B", ingredients: ["cheese"] },
      { title: "Veggies", text: "Layer on sliced cucumber, tomato and onion. Pat the tomato dry first.", image: w4, bg: "#8FBF6A", ingredients: ["cucumber", "tomato", "onion"] },
      { title: "Ready", text: "Close it, cut it in half, and eat it fresh or wrap it in foil or paper to carry.", image: w5, bg: "#D9825B" },
    ],
  },
      {
    id: "instant-mash",
    name: "Mash, Beans & Veg",
    tagline: "Cheap, filling and made from potatoes.",
    time: "25 min",
    equipment: "Induction + pan",
    stages: [
      { title: "Boil", text: "Chop potatoes into chunks and boil them in a pan until soft, about 15 minutes.", image: m1, bg: "#E9DCC3", ingredients: ["potato"] },
      { title: "Mash", text: "Drain the water, add a little butter and salt, then mash with a fork until smooth.", image: m2, bg: "#F0C987" },
      { title: "Load up", text: "Drain the canned veg and beans, then stir them into the hot mash.", image: m3, bg: "#A8C77A", ingredients: ["canned-veg", "beans"] },
      { title: "Season", text: "Sprinkle in the vegetable seasoning and mix it through.", image: m4, bg: "#D98B4E", ingredients: ["seasoning"] },
      { title: "Ready", text: "Give it a final stir and eat while it's hot.", image: m5, bg: "#F4E3B5" },
    ],
  },
    {
    id: "garden-salad",
    name: "Desi Garden Salad",
    tagline: "Raw veggies, paneer and a squeeze of lemon.",
    time: "10 min",
    equipment: "Container + knife",
    stages: [
      { title: "Chop", text: "Roughly chop lettuce or cabbage, cucumber, tomato and onion into your container.", image: g1, bg: "#CFE3A8", ingredients: ["lettuce", "cucumber", "tomato", "onion"] },
      { title: "Paneer", text: "Add a handful of fresh paneer cubes, ideally packaged and kept chilled.", image: g2, bg: "#F3E6C4", ingredients: ["paneer"] },
      { title: "Season", text: "Add a pinch of salt, pepper and chaat masala.", image: g3, bg: "#E8A04A", ingredients: ["salt-pepper", "chaat-masala"] },
      { title: "Squeeze", text: "Squeeze in half a lemon and add some chopped coriander.", image: g4, bg: "#E4D84F", ingredients: ["lemon", "coriander"] },
      { title: "Shake", text: "Close the lid and shake well. Eat it fresh, or within a few hours if you pack it.", image: g5, bg: "#E2735F" },
    ],
  },
    {
    id: "veggie-stir-fry",
    name: "Veggie Stir-Fry",
    tagline: "Fast, flexible and not heavy.",
    time: "15 min",
    equipment: "Induction + pan",
    stages: [
      { title: "Heat", text: "Heat 2 tablespoons of oil in a large pan on medium-high heat.", image: f1, bg: "#F2C75C", ingredients: ["oil"] },
      { title: "Sizzle", text: "Add 2 tablespoons of soy sauce, a teaspoon of chilli flakes, the onion, pepper and zucchini. Stir for 2-3 minutes.", image: f2, bg: "#D9573B", ingredients: ["soy-sauce", "chilli-flakes", "onion", "capsicum", "zucchini"] },
      { title: "Garlic", text: "Add 3 minced garlic cloves and keep stirring for 1 minute.", image: f3, bg: "#E8DDB5", ingredients: ["garlic"] },
      { title: "Broccoli", text: "Add the broccoli and stir for a couple of minutes, until the zucchini softens and the broccoli turns bright green.", image: f4, bg: "#7DB35A", ingredients: ["broccoli"] },
      { title: "Serve", text: "Serve over cooked rice. Top with sesame seeds or chopped peanuts if you like.", image: f5, bg: "#F4E9C8", ingredients: ["rice", "peanuts"] },
    ],
  },
    {
    id: "elevated-ramen",
    name: "Elevated Ramen",
    tagline: "Instant noodles, but make it fresh.",
    time: "15 min",
    equipment: "Induction + pan",
    stages: [
      { title: "Chop", text: "Slice a carrot, some cabbage and a capsicum into thin strips.", image: r1, bg: "#F2B880", ingredients: ["carrot", "cabbage", "capsicum"] },
      { title: "Sizzle", text: "Heat a spoon of oil in a pan. Fry the carrot for 3-4 minutes, then add chopped garlic.", image: r2, bg: "#D9703A", ingredients: ["oil", "garlic"] },
      { title: "Stir", text: "Add the cabbage and capsicum and stir for 2 minutes. Keep them a bit crunchy.", image: r3, bg: "#8DB36B" },
      { title: "Noodles", text: "Cook the noodles as the packet says, in a separate pot or your kettle.", image: r4, bg: "#EBCB6B", ingredients: ["noodles"] },
      { title: "Top it", text: "Pile the veggies on the noodles and eat while hot.", image: r5, bg: "#F6E3C0" },
    ],
  },
    {
    id: "omelette",
    name: "Masala Omelette",
    tagline: "Two eggs, one pan, ten minutes.",
    time: "10 min",
    equipment: "Induction + pan",
    stages: [
      { title: "Chop", text: "Finely chop an onion, a tomato, a green chilli and some coriander.", image: e1, bg: "#F1C27D", ingredients: ["onion", "tomato", "green-chilli", "coriander"] },
      { title: "Whisk", text: "Crack 2 eggs into a bowl, add a pinch of salt and the chopped veg, then whisk well.", image: e2, bg: "#F6E27F", ingredients: ["eggs", "salt-pepper"] },
      { title: "Pour", text: "Heat a spoon of oil in a pan on medium heat and pour in the mixture.", image: e3, bg: "#E8914F", ingredients: ["oil"] },
      { title: "Flip", text: "Cook for 2-3 minutes until the edges turn golden, then flip and cook 2 minutes more.", image: e4, bg: "#C96F4A" },
      { title: "Ready", text: "Slide it onto a plate and eat hot, with bread or roti.", image: e5, bg: "#F7E8C6" },
    ],
  },
];