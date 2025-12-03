// // import { motion } from "framer-motion";

// const dishes = [
//   // { id: 1, src: "./chicken.jpg", alt: "Chicken", name: "Spicy Chicken", price: "₹499" },
//   // { id: 2, src: "./dimsum.jpg", alt: "Dim Sum", name: "Delicious Dim Sum", price: "₹299" },
//   // { id: 3, src: "./korean3.jpg", alt: "Korean Rice", name: "Korean Rice Bowl", price: "₹349" },
//   // { id: 4, src: "./thai.jpg", alt: "Green Curry", name: "Green Curry", price: "₹399" },
//   { id: 1, src: "./roll.jpg", alt: "Chicken", name: "Spicy Chicken" },
//   { id: 2, src: "./veg sushi.jpg", alt: "Dim Sum", name: "Sushi" },
//   { id: 3, src: "./veg ramen.jpg", alt: "Korean Rice", name: "Korean Ramen" },
//   { id: 4, src: "./bau.jpg", alt: "Green Curry", name: "Dimsum"},
// ];

// export default function SignatureDish() {
//   return (
//     <section className="min-h-screen bg-[#192436] px-6 py-20 md:px-20 text-white flex flex-col items-center">
//       {/* Header */}
//       <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center mb-16">
//         <h2 className="text-5xl font-extrabold tracking-wide select-none mb-6 md:mb-0">
//           Signature Categories
//         </h2>
//       </div>

//       {/* Dish Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 w-full max-w-7xl">
//         {dishes.map((dish) => (
//           <div
//             key={dish.id}
//             className="group flex flex-col items-center cursor-pointer select-none"
//             initial="hidden"
//             whileHover="visible"
//             animate="hidden"
//           >
//             {/* Image Container */}
//             <div
//               className="relative w-full overflow-hidden rounded-xl shadow-lg"
//               variants={{
//                 hidden: { scale: 1 },
//                 visible: { scale: 1.05 },
//               }}
//               transition={{ duration: 0.5  }}
//             >
//               <img
//                 src={dish.src}
//                 alt={dish.alt}
//                 className="w-full h-80 md:h-96 object-cover rounded-xl"
//               />
//               {/* White sliding overlay */}
//               <div
//                 className="absolute top-0 left-0 h-full w-full bg-white opacity-20 pointer-events-none"
//                 initial={{ x: "-100%" }}
//                 animate={{ x: 0 }}
//                 transition={{ duration: 0.7,  ease: "easeOut" }}
//                 style={{ originX: 0 }}
//                 variants={{
//                   hidden: { x: "-100%" },
//                   visible: { x: "100%" },
//                 }}
//               />
//             </div>

//             {/* Text container */}
//             <div
//               className="mt-8 w-full text-center"
//               variants={{
//                 hidden: { opacity: 0, y: 20 },
//                 visible: { opacity: 1, y: 0 },
//               }}
//               transition={{ duration: 0.3 }}
//             >
//               <p className="text-2xl font-semibold text-white drop-shadow-md">{dish.name}</p>
//               <p className="text-lg font-medium text-white drop-shadow-md mt-1">{dish.price}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


import React, { useState } from "react";

const dishes = [
  { id: 1, src: "./roll.webp", alt: "Spicy Chicken Roll", name: "Spicy Chicken" },
  { id: 2, src: "./veg sushi.webp", alt: "Veg Sushi", name: "Sushi" },
  { id: 3, src: "./veg ramen.webp", alt: "Korean Ramen", name: "Korean Ramen" },
  { id: 4, src: "./bau.webp", alt: "Dimsum", name: "Dimsum" },
];

export default function SignatureDish() {
  return (
    <section className="min-h-screen bg-[#192436] px-6 py-20 md:px-20 text-white flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row justify-between items-center mb-16">
        <h2 className="text-5xl font-extrabold tracking-wide select-none mb-6 md:mb-0">
          Signature Categories
        </h2>
      </div>

      {/* Dish Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 w-full max-w-7xl">
        {dishes.map((dish) => (
          <HoverImage key={dish.id} dish={dish} />
        ))}
      </div>
    </section>
  );
}

function HoverImage({ dish }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="cursor-pointer select-none rounded-xl overflow-hidden shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={dish.src}
          alt={dish.alt}
          className="w-full h-80 md:h-96 object-cover rounded-xl transition-transform duration-500 ease-in-out"
          style={{ transform: isHovered ? "scale(1.05)" : "scale(1)" }}
          loading="lazy"
        />

        {/* Left half overlay */}
        <div
          className="absolute top-0 left-0 w-1/2 h-full bg-white opacity-20 transition-transform duration-500 ease-in-out"
          style={{
            transformOrigin: "left center",
            transform: isHovered ? "translateX(-100%)" : "translateX(0)",
          }}
        />

        {/* Right half overlay */}
        <div
          className="absolute top-0 right-0 w-1/2 h-full bg-white opacity-20 transition-transform duration-500 ease-in-out"
          style={{
            transformOrigin: "right center",
            transform: isHovered ? "translateX(100%)" : "translateX(0)",
          }}
        />
      </div>

      {/* Dish name below the image, fade in on hover */}
      <div
        className={`mt-4 text-center text-xl font-semibold text-white transition-opacity duration-300 ${
          isHovered ? "opacity-100" : "opacity-0"
        }`}
      >
        {dish.name}
      </div>
    </div>
  );
}



