import { useState, useEffect } from "react";

const menuData = [
  {
    category: "Soups",
    image: "./Veg Lemon Corriender Soup online.jpg",
    dualItems: [
      {
        name: "Clear Soup",
        description: "Clear broth simmered in flavours of fresh ingredients.",
        // vegPrice: "₹135",
        // nonVegPrice: "₹145"
      },
      {
        name: "Sweet Corn Soup",
        description: "Classic Indo-Chinese style soup to comfort the soul.",
        // vegPrice: "₹135",
        // nonVegPrice: "₹145"
      },
      {
        name: "Lemon Coriander Soup",
        description: "Healthy soup with flavour notes from lemon and coriander.",
        // vegPrice: "₹135",
        // nonVegPrice: "₹145"
      },
      {
        name: "Hot & Sour Soup",
        description: "Spicy, tangy, thickened soup with ingredients of choice.",
        // vegPrice: "₹135",
        // nonVegPrice: "₹145"
      },
      {
        name: "Manchow Soup",
        description: "Soup with slurpy noodles to satisfy hunger pangs.",
        // vegPrice: "₹135",
        // nonVegPrice: "₹145"
      },
      {
        name: "Tom Yum Soup",
        description: "Fragrant Thai soup made with spices and herbs.",
        // vegPrice: "₹135",
        // nonVegPrice: "₹145"
      }
    ]
  },
  {
    category: "Dimsums",
    image: "./Veg Dimsum.jpg",
    items: [
      {
        name: "Mushroom & Bok Choy Dimsum",
        // price: "₹205",
        description: "Delicate dimsums filled with sautéed mushroom and bok choy, wrapped in translucent skin."
      },
      {
        name: "Chicken & Bok Choy Dimsum",
        // price: "₹235",
        description: "Tender chicken and bok choy in delicate wrap of ginger, soy and sesame oil."
      },
      {
        name: "Chicken & Basil Dimsum",
        // price: "₹235",
        description: "Chicken dimsum infused with Thai basil, folded delicately."
      },
      // {
      //   name: "Prawn Har Gow Dimsum",
      //   price: "₹319",
      //   description: "Classic Cantonese-style prawn dimsum with hints of ginger and sesame oil."
      // }
    ]
  },
  {
    category: "Sushi",
    image: "./sushi.jpg",
    items: [
      // {
      //   name: "Asparagus Tempura Sushi",
      //   price: "₹425",
      //   description: "A delightful combination of tempura-fried asparagus and seasoned rice."
      // },
      // {
      //   name: "California Crab Sushi",
      //   price: "₹425",
      //   description: "Crab California sushi with cucumber, avocado, and crisp nori wrap."
      // },
      {
        name: "Mushroom Tempura Maki Sushi",
        // price: "₹425",
        description: "Maki rolls with mushroom tempura and seasoned rice."
      },
      {
        name: "Vegetable California Sushi",
        // price: "₹425",
        description: "Fresh vegetables in California-style rolls seasoned with vinegar rice."
      },
      {
        name: "Prawns Tempura Sushi",
        // price: "₹499",
        description: "Prawns tempura sushi with red and white vinegar rice."
      }
    ]
  },
  {
    category: "Starters",
    image: "./Burnt Garlic Chicken.jpg",
    vegItems: [
      {
        name: "Thai Basil Gobi",
        // price: "₹160",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Thai Basil Mushroom",
        // price: "₹190",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Thai Basil Baby Corn",
        // price: "₹190",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Thai Basil Paneer",
        // price: "₹275",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Manchurian Mushroom",
        // price: "₹190",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Manchurian Baby Corn",
        // price: "₹190",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Manchurian Gobi",
        // price: "₹160",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Manchurian Paneer",
        // price: "₹275",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Chilli Panner",
        // price: "₹275",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Chilli Gobi",
        // price: "₹160",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Chilli Mushroom",
        // price: "₹190",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Chilli Baby Corn",
        // price: "₹190",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Burnt Garlic Paneer",
        // price: "₹275",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
       {
        name: "Burnt Garlic Gobi",
        // price: "₹160",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
       {
        name: "Burnt Garlic Mushroom",
        // price: "₹190",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
       {
        name: "Burnt Garlic Baby Corn",
        // price: "₹190",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
      {
        name: "Kung Pao Paneer",
        // price: "₹275",
        description: "A Thai classic dish of sautéed paneer in sweet chilli & soy glaze with cashews."
      },
      {
        name: "Honey Chilli Lotus Stem",
        // price: "₹280",
        description: "Thinly-sliced lotus stems fried with flavours of honey and red chili."
      }
    ],
    nonVegItems: [
      {
        name: "Chicken Drumsticks",
        // price: "₹275",
        description: "Marinated chicken wings then deep fried for an apt start to a great meal."
      },
      {
        name: "Three Pepper Chicken",
        // price: "₹285",
        description: "Chicken pieces in Thai sauce with red, green & black pepper."
      },
      {
        name: "Thai Basil Chicken",
        // price: "₹285",
        description: "Chicken simmered in Thai sauces and basil."
      },
      {
        name: "Crispy Chilli Chicken",
        // price: "₹287",
        description: "Boneless chicken in burnt garlic sauce."
      },
      {
        name: "Chilli Chicken",
        // price: "₹330",
        description: "Spicy grilled skewers of chicken with Thai sauce."
      },
      {
        name: "Chicken Manchurian",
        // price: "₹275",
        description: "Sautéed chicken with cashews, onions and chilli sauce."
      },
      {
        name: "Burnt Garlic Chicken",
        // price: "₹275",
        description: "Chicken glazed in sesame sauce."
      },
      {
        name: "Chicken Satay",
        // price: "₹287",
        description: "Fried chicken wings tossed in hot chilli garlic sauce."
      },
      // {
      //   name: "Fish in Brown Thai Sauce",
      //   price: "₹315",
      //   description: "Pan-fried fish in Thai brown sauce."
      // },
      // {
      //   name: "Yakitori Chilli Fish",
      //   price: "₹315",
      //   description: "Grilled fish in yakitori sauce and chillies."
      // },
      // {
      //   name: "Kongjee Crispy Lamb",
      //   price: "₹365",
      //   description: "Deep-fried lamb in Kongjee sauce."
      // },
      // {
      //   name: "Shredded Lamb with Bell Peppers",
      //   price: "₹365",
      //   description: "Shredded lamb sautéed with onions and peppers."
      // }
    ]
  },
  {
    category: "Main Course",
    image: "./Chicken Manchurian.jpg",
    vegItems: [
      {
        name: "Thai Basil Gobi",
        // price: "₹160",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Thai Basil Mushroom",
        // price: "₹190",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Thai Basil Baby Corn",
        // price: "₹190",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Thai Basil Paneer",
        // price: "₹275",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Manchurian Mushroom",
        // price: "₹190",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Manchurian Baby Corn",
        // price: "₹190",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Manchurian Gobi",
        // price: "₹160",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Manchurian Paneer",
        // price: "₹275",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Chilli Panner",
        // price: "₹275",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Chilli Gobi",
        // price: "₹160",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Chilli Mushroom",
        // price: "₹190",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Chilli Baby Corn",
        // price: "₹190",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Burnt Garlic Paneer",
        // price: "₹275",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
       {
        name: "Burnt Garlic Gobi",
        // price: "₹160",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
       {
        name: "Burnt Garlic Mushroom",
        // price: "₹190",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
       {
        name: "Burnt Garlic Baby Corn",
        // price: "₹190",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
      {
        name: "Kung Pao Paneer",
        // price: "₹275",
        description: "A Thai classic dish of sautéed paneer in sweet chilli & soy glaze with cashews."
      },
      {
        name: "Honey Chilli Lotus Stem",
        // price: "₹280",
        description: "Thinly-sliced lotus stems fried with flavours of honey and red chili."
      }
    ],
    nonVegItems: [
      {
        name: "Chicken Drumsticks",
        // price: "₹275",
        description: "Marinated chicken wings then deep fried for an apt start to a great meal."
      },
      {
        name: "Three Pepper Chicken",
        // price: "₹285",
        description: "Chicken pieces in Thai sauce with red, green & black pepper."
      },
      {
        name: "Thai Basil Chicken",
        // price: "₹285",
        description: "Chicken simmered in Thai sauces and basil."
      },
      {
        name: "Crispy Chilli Chicken",
        // price: "₹287",
        description: "Boneless chicken in burnt garlic sauce."
      },
      {
        name: "Chilli Chicken",
        // price: "₹330",
        description: "Spicy grilled skewers of chicken with Thai sauce."
      },
      {
        name: "Chicken Manchurian",
        // price: "₹275",
        description: "Sautéed chicken with cashews, onions and chilli sauce."
      },
      {
        name: "Burnt Garlic Chicken",
        // price: "₹275",
        description: "Chicken glazed in sesame sauce."
      },
      {
        name: "Chicken Satay",
        // price: "₹287",
        description: "Fried chicken wings tossed in hot chilli garlic sauce."
      },
      // {
      //   name: "Fish in Brown Thai Sauce",
      //   price: "₹315",
      //   description: "Pan-fried fish in Thai brown sauce."
      // },
      // {
      //   name: "Yakitori Chilli Fish",
      //   price: "₹315",
      //   description: "Grilled fish in yakitori sauce and chillies."
      // },
      // {
      //   name: "Kongjee Crispy Lamb",
      //   price: "₹365",
      //   description: "Deep-fried lamb in Kongjee sauce."
      // },
      // {
      //   name: "Shredded Lamb with Bell Peppers",
      //   price: "₹365",
      //   description: "Shredded lamb sautéed with onions and peppers."
      // }
    ]
  },
  {
    category: "Rice",
    image: "./Chi Schezwan Rice.jpg",
    vegItems: [
      {
        name: "Thai Basil Gobi",
        // price: "₹160",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Thai Basil Mushroom",
        // price: "₹190",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Thai Basil Baby Corn",
        // price: "₹190",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Thai Basil Paneer",
        // price: "₹275",
        description: "A pleasant coming together of Thai sauces and basil leaves. Gobi/Mushroom/Baby Corn/Paneer."
      },
      {
        name: "Manchurian Mushroom",
        // price: "₹190",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Manchurian Baby Corn",
        // price: "₹190",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Manchurian Gobi",
        // price: "₹160",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Manchurian Paneer",
        // price: "₹275",
        description: "Fried cauliflower florets / paneer cubes sautéed in oriental sauces."
      },
      {
        name: "Chilli Panner",
        // price: "₹275",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Chilli Gobi",
        // price: "₹160",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Chilli Mushroom",
        // price: "₹190",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Chilli Baby Corn",
        // price: "₹190",
        description: "The softness of paneer meets the fire of spices like pepper & paprika."
      },
      {
        name: "Burnt Garlic Paneer",
        // price: "₹275",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
       {
        name: "Burnt Garlic Gobi",
        // price: "₹160",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
       {
        name: "Burnt Garlic Mushroom",
        // price: "₹190",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
       {
        name: "Burnt Garlic Baby Corn",
        // price: "₹190",
        description: "The crunch of burnt garlic and creamy paneer is a delight to taste!"
      },
      {
        name: "Kung Pao Paneer",
        // price: "₹275",
        description: "A Thai classic dish of sautéed paneer in sweet chilli & soy glaze with cashews."
      },
      {
        name: "Honey Chilli Lotus Stem",
        // price: "₹280",
        description: "Thinly-sliced lotus stems fried with flavours of honey and red chili."
      }
    ],
    nonVegItems: [
      {
        name: "Chicken Drumsticks",
        // price: "₹275",
        description: "Marinated chicken wings then deep fried for an apt start to a great meal."
      },
      {
        name: "Three Pepper Chicken",
        // price: "₹285",
        description: "Chicken pieces in Thai sauce with red, green & black pepper."
      },
      {
        name: "Thai Basil Chicken",
        // price: "₹285",
        description: "Chicken simmered in Thai sauces and basil."
      },
      {
        name: "Crispy Chilli Chicken",
        // price: "₹287",
        description: "Boneless chicken in burnt garlic sauce."
      },
      {
        name: "Chilli Chicken",
        // price: "₹330",
        description: "Spicy grilled skewers of chicken with Thai sauce."
      },
      {
        name: "Chicken Manchurian",
        // price: "₹275",
        description: "Sautéed chicken with cashews, onions and chilli sauce."
      },
      {
        name: "Burnt Garlic Chicken",
        // price: "₹275",
        description: "Chicken glazed in sesame sauce."
      },
      {
        name: "Chicken Satay",
        // price: "₹287",
        description: "Fried chicken wings tossed in hot chilli garlic sauce."
      },
      // {
      //   name: "Fish in Brown Thai Sauce",
      //   price: "₹315",
      //   description: "Pan-fried fish in Thai brown sauce."
      // },
      // {
      //   name: "Yakitori Chilli Fish",
      //   price: "₹315",
      //   description: "Grilled fish in yakitori sauce and chillies."
      // },
      // {
      //   name: "Kongjee Crispy Lamb",
      //   price: "₹365",
      //   description: "Deep-fried lamb in Kongjee sauce."
      // },
      // {
      //   name: "Shredded Lamb with Bell Peppers",
      //   price: "₹365",
      //   description: "Shredded lamb sautéed with onions and peppers."
      // }
    ]
  },
  // {
  //   category: "Speciality Oriental Rice with Sauce",
  //   image: "./Prawns Pot Rice.jpg",
  //   items: [
  //     {
  //       name: "Chicken Triple Schezwan Rice",
  //       description: "Aromatic fried rice and sizzlers of your choice with the fragrance of the orient casting a spell on your senses. Prawns/ Chicken/ Egg/ Veg.",
  //       prices: {
  //         Veg: "₹275",
  //         Egg: "₹385",
  //         Chicken: "₹405",
  //         Prawns: "₹425"
  //       }
  //     },
  //     {
  //       name: "Red/ Green Thai Curry with Rice",
  //       description: "This impressively popular offering is delicious in both variants, the red and the green. Key ingredients like galangal, kefir, lemon grass make for a very exciting palate pleaser.",
  //       prices: {
  //         Veg: "₹275",
  //         Egg: "₹385",
  //         Chicken: "₹405",
  //         Prawns: "₹425"
  //       }
  //     },
  //     {
  //       name: "Pot Rice",
  //       description: "Steamed aromatic rice served with a Chinese gravy of a variety of vegetables.",
  //       prices: {
  //         Veg: "₹275",
  //         Egg: "₹385",
  //         Chicken: "₹405",
  //         Prawns: "₹425"
  //       }
  //     },
  //     {
  //       name: "Korean Fried Rice",
  //       description: "Robustly flavoured with rich elements of multiple grains, ruffles and beans, this rice fried rice is a must-try.",
  //       prices: {
  //         Veg: "₹275",
  //         Egg: "₹385",
  //         Chicken: "₹405",
  //         Prawns: "₹425"
  //       }
  //     }
  //   ]
  // },
  {
    category: "Noodles",
    image: "./Prawns Burnt Garlice Noodles.jpg",
    items: [
      {
        name: "Harea Noodles",
        description: "A culinary area of freshness created traditional and new favorites with imported noodles and vegetables.",
        // prices: { Veg: "₹210", Chicken: "₹225" }
      },
      {
        name: "Schezwan Noodles",
        description: "Noodles with the fragrance of water - these sugar models will reproduce well, with additives, flavor, and natural potions.",
        // prices: { Veg: "₹215", Chicken: "₹235" }
      },
      {
        name: "Pan Fried Noodles",
        description: "Southern meat is a luxury cream variety that created delight.",
        // prices: { Veg: "₹225", Chicken: "₹225" }
      },
      {
        name: "Pad Thai Noodles",
        description: "A favorite food to serve with rice noodles that have great flavors, served with chopped roasted tomatoes.",
        // prices: { Veg: "₹225", Chicken: "₹225" }
      },
      {
        name: "Burnt Garlic Noodles",
        description: "Flavored with recently brewed garlic and vegetables on a next salad.",
        // prices: { Veg: "₹225", Chicken: "₹225" }
      },
      {
        name: "Migorneg Noodles",
        description: "From the culinary façade of chicken stock, dish adapted with rich ice cereal leaves and ingredients covered by honey.",
        // prices: { Veg: "₹225", Chicken: "₹225" }
      }
    ]
  },
  {
    category: "Desserts",
    image: "./dess.jpg",
    items: [
      // {
      //   name: "Date & Coconut Pancakes",
      //   description: "Light, fluffy pancakes with delicate layers of coconut and bright red syrup.",
      //   price: "₹110"
      // },
      {
        name: "Darsaan",
        description: "Deep-fried crispy dessert served with a variety of cream options for added versatility.",
        // price: "₹110"
      },
      {
        name: "Tum Tim Grob",
        description: "A delightful introduction that helps flowers and flavors shine, perfect for establishing superior satisfaction.",
        // price: "₹125"
      }
    ]
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Soups");
  const [starterType, setStarterType] = useState("Veg");
  const [mainCourseType, setMainCourseType] = useState("Veg");
  const [riceType, setRiceType] = useState("Veg");
  // const [noodlesType, setNoodlesType] = useState("Veg");

  const [animateKey, setAnimateKey] = useState(0);

  const current = menuData.find((c) => c.category === activeCategory);
  const isStarters = activeCategory === "Starters";
  const isMainCourse = activeCategory === "Main Course";
  const isRice = activeCategory === "Rice";
  // const isNoodles = activeCategory === "Noodles";

  const isDual = current.dualItems !== undefined;

  // const itemsToShow = isStarters
  //   ? starterType === "Veg"
  //     ? current.vegItems
  //     : current.nonVegItems
  //   : isDual
  //   ? current.dualItems
  //   : current.items;

  // const itemsToShow = isMainCourse
  //   ? starterType === "Veg"
  //     ? current.vegItems
  //     : current.nonVegItems
  //   : isDual
  //   ? current.dualItems
  //   : current.items;

  // const itemsToShow = isStarters
  // ? starterType === "Veg"
  //   ? current.vegItems
  //   : current.nonVegItems
  // : isMainCourse
  // ? current.items
  // : isDual
  // ? current.dualItems
  // : current.items;

const itemsToShow = isStarters
  ? starterType === "Veg"
    ? current.vegItems
    : current.nonVegItems
  : isMainCourse
  ? mainCourseType === "Veg"
    ? current.vegItems
    : current.nonVegItems
  : isRice
  ? riceType === "Veg"
    ? current.vegItems
    : current.nonVegItems
  : isDual
  ? current.dualItems
  : current.items;



  // const itemsToShow = isStarters
  // ? (starterType === "Veg" ? current.vegItems : current.nonVegItems)
  // : isMainCourse
  // ? (mainCourseType === "Veg" ? current.vegItems : current.chickenItems)
  // : isRice
  // ? (riceType === "Veg" ? current.vegItems : current.chickenItems)
  // : current.items;



  // Trigger animation key change on category or starter type change for fade effect
  useEffect(() => {
    setAnimateKey((k) => k + 1);
  }, [activeCategory, starterType]);

  return (
    <>
      <style>{`
        /* Animate fade slide up effect for content */
        @keyframes fadeSlideUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-slide-up {
          animation: fadeSlideUp 0.6s ease forwards;
        }

        /* Animate image fade in */
        @keyframes fadeIn {
          from {opacity: 0;}
          to {opacity: 1;}
        }

        .fade-in-image {
          animation: fadeIn 0.8s ease forwards;
        }

        /* Animate button hover scale */
        .btn-scale:hover {
          transform: scale(1.05);
          transition: transform 0.3s ease;
        }

        /* For smooth transition when switching categories */
        .fade-container {
          position: relative;
        }

        /* Responsive adjustments */
        @media(min-width: 768px) {
          /* smaller image (40%) and wider text (60%) on md+ */
          .image-half {
            width: 40% !important;
          }
          .content-half {
            width: 60% !important;
          }
        }
      `}</style>

      <section className="w-full min-h-screen bg-[#192436] px-6 md:px-12 py-16 flex flex-col items-center">
        <h2 className="text-5xl md:text-6xl font-extrabold text-center text-[#D8C4B6] mb-12 fade-slide-up">
          Galangal Asian Kitchen Menu
        </h2>

        <div className="flex flex-wrap gap-6 mb-10 px-2 w-full max-w-7xl overflow-hidden">
          {menuData.map((cat) => (
            <button
              key={cat.category}
              onClick={() => {
                setActiveCategory(cat.category);
                if (cat.category === "Starters") setStarterType("Veg");
              }}
              className={`btn-scale flex-shrink-0 px-8 py-3 rounded-full text-lg font-semibold border transition-all duration-300 whitespace-nowrap ${
                cat.category === activeCategory
                  ? "bg-[#3E2723] text-white border-[#3E2723]"
                  : "bg-white text-[#3E2723] border-[#3E2723] hover:bg-[#3E2723] hover:text-white"
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {isStarters && (
          <div className="flex gap-4 mb-6">
            {["Veg", "Non-Veg"].map((type) => (
              <button
                key={type}
                onClick={() => setStarterType(type)}
                className={`btn-scale px-6 py-2 rounded-full text-md font-medium border ${
                  starterType === type
                    ? "bg-[#D8C4B6] text-[#3E2723] border-[#3E2723]"
                    : "bg-white text-[#3E2723] border-[#3E2723] hover:bg-[#3E2723] hover:text-white"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        )}

        {isMainCourse && (
  <div className="flex gap-4 mb-6">
    {["Veg", "Non-Veg"].map((type) => (
      <button
        key={type}
        onClick={() => setMainCourseType(type)}
        className={`btn-scale px-6 py-2 rounded-full border ${
          mainCourseType === type
            ? "bg-[#D8C4B6] text-[#3E2723]"
            : "bg-white text-[#3E2723]"
        }`}
      >
        {type}
      </button>
    ))}
  </div>
)}

{isRice && (
  <div className="flex gap-4 mb-6 ">
    {["Veg", "Non-Veg"].map((type) => (
      <button
        key={type}
        onClick={() => setRiceType(type)}
        className={`btn-scale px-6 py-2 rounded-full border ${
          riceType === type
             ? "bg-[#D8C4B6] text-[#3E2723]"
            : "bg-white text-[#3E2723]"
        }`}
      >
        {type}
      </button>
    ))}
  </div>
)}

{/* {isNoodles && (
  <div className="flex gap-4 mb-6 ">
    {["Veg", "Non-Veg"].map((type) => (
      <button
        key={type}
        onClick={() => setNoodlesType(type)}
        className={`btn-scale px-6 py-2 rounded-full border ${
          riceType === type
             ? "bg-[#D8C4B6] text-[#3E2723]"
            : "bg-white text-[#3E2723]"
        }`}
      >
        {type}
      </button>
    ))}
  </div>
)} */}

        <div className="w-full max-w-7xl bg-white rounded-3xl shadow-xl flex flex-col md:flex-row overflow-hidden fade-container">
          <div
            key={"img-" + animateKey}
            className="fade-in-image w-full md:w-2/5 image-half"
          >
            <img
              src={current.image}
              alt={current.category}
              className="w-full h-full object-cover p-7 rounded-l-3xl"
              loading="lazy"
            />
          </div>
          <div
            key={"content-" + animateKey}
            className="fade-slide-up w-full md:w-3/5 content-half p-8 md:p-12 flex flex-col justify-center"
          >
            <h3 className="text-4xl font-bold text-[#3E2723] mb-6 select-none">
              {current.category} {isStarters ? `(${starterType})` : ""}
            </h3>

            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-4">
              {itemsToShow.map((item, i) => (
                <div key={i} className="border-b pb-4 border-[#E0D4C0]">
                  <div className="flex justify-between items-center">
                    <span className="text-2xl text-[#5D4037] font-semibold select-text">
                      {item.name}
                    </span>
                    {/* {item.prices ? (
                      <div className="text-right space-y-1 text-sm text-[#4E342E] select-text">
                        {Object.entries(item.prices).map(([type, price]) => (
                          <div key={type}>
                            {type}: {price}
                          </div>
                        ))}
                      </div>
                    ) : isDual ? (
                      <div className="text-right select-text">
                        <div className="text-sm text-[#4E342E]">Veg {item.vegPrice}</div>
                        <div className="text-sm text-[#4E342E]">Non-Veg {item.nonVegPrice}</div>
                      </div>
                    ) : (
                      <span className="text-2xl text-[#6D4C41] font-bold select-text">
                        {item.price}
                      </span> */}

                      {item.prices ? (
  isMainCourse ? (
    <span className="text-2xl text-[#6D4C41] font-bold select-text">
      {mainCourseType === "Veg"
        ? item.prices.Veg
        : item.prices.Chicken ||
          item.prices.NonVeg ||
          item.prices.Fish ||
          item.prices.Prawns}
    </span>
  ) : (
    <div className="text-right space-y-1 text-sm text-[#4E342E] select-text">
      {Object.entries(item.prices).map(([type, price]) => (
        <div key={type}>
          {type}: {price}
        </div>
      ))}
    </div>
  )
) : isDual ? (
  <div className="text-right select-text">
    <div className="text-sm text-[#4E342E]">Veg {item.vegPrice}</div>
    <div className="text-sm text-[#4E342E]">Non-Veg {item.nonVegPrice}</div>
  </div>
) : (
  <span className="text-2xl text-[#6D4C41] font-bold select-text">
    {item.price}
  </span>
)}

                    
                  </div>
                  <p className="text-[#8D6E63] text-sm mt-1 select-text">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}





