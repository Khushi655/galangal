import React, { useEffect, useRef } from "react";
// import { motion, useAnimation } from "framer-motion";

const images = [
  "./egg ramen.webp",
  "./Prawns Burnt Garlice Noodles.webp",
  "./Veg Dimsum.webp",
  "./roll.webp",
  "./bau.webp",
  "./veg ramen.webp",
  "./veg sushi.webp",
  "./egg ramen.webp",
  "./dess.webp",
  "./roll.webp",
  "./Prawns Burnt Garlice Noodles.webp",
  "./bau.webp",
  "./veg sushi.webp",
  "./veg ramen.webp",
  "./dess.webp",
  "./Veg Dimsum.webp",
  "./dess.webp",
];

const Gallery = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    let scrollAmount = 0;
    const scrollStep = 1;
    const delay = 20;

    const scrollInterval = setInterval(() => {
      if (container) {
        scrollAmount += scrollStep;
        container.scrollLeft += scrollStep;

        if (scrollAmount >= container.scrollWidth / 2) {
          scrollAmount = 0;
          container.scrollLeft = 0;
        }
      }
    }, delay);

    return () => clearInterval(scrollInterval);
  }, []);

  // Controls for vertical wave animation
  // const controls = useAnimation();

  // React.useEffect(() => {
  //   controls.start(i => ({
  //     y: [0, -15, 0],s
  //     transition: {
  //       // repeat: Infinity,
  //       duration: 4,
  //       ease: "easeInOut",
  //       delay: i * 0.3,
  //     }
  //   }));
  // }, [controls]);

  const allImages = [...images, ...images]; // Duplicate for seamless loop

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden whitespace-nowrap scrollbar-hide py-10"
      style={{ scrollBehavior: "smooth" }}
    >
      {allImages.map((src, index) => (
        <img
          key={index}
          src={src}
          alt={`img-${index}`}
          custom={index % images.length} // pass cycle index for stagger
          // animate={controls}
          className="inline-block h-[360px] w-[260px] object-cover rounded-[25px] mx-4 shadow-xl"
          style={{
            // Subtle scale difference for odd and even for uniqueness
            scale: index % 2 === 0 ? 1 : 0.95
          }}
          whileHover={{ scale: 1.1, zIndex: 10, boxShadow: "0 8px 25px rgba(0,0,0,0.5)" }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
      ))}
    </div>
  );
};

export default Gallery;
