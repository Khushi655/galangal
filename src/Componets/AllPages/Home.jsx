import React from "react";
// import { motion } from "framer-motion";


const Homepage = () => {
  return (
    <section className="w-full min-h-screen flex flex-col md:flex-row bg-white text-[#1C2027] overflow-hidden">
      
      {/* LEFT SIDE */}
      <div
        className="flex flex-col justify-center w-full md:w-1/2 px-6 sm:px-10 md:px-16 lg:px-24 py-20 gap-6"
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <h2
          className="text-xs sm:text-sm font-medium tracking-widest text-[#7F7564] uppercase "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {/* Crafted with Passion */}
        </h2>

        {/* <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-[#1C2027]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Welcome to <br />
          <span className="text-[#393E46]">Galangal Asian Kitchen</span>
        </h1> */}
   <h1
  className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#1C2027]"
  style={{ fontFamily: "'El Messiri', sans-serif" }}
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.5 }}
>
  Welcome to <br />
  <span className="text-[#393E46]" style={{ fontFamily: "'El Messiri', sans-serif" }}>
    Galangal Pan Asian Kitchen
  </span>
</h1>



        <p
          className="text-base sm:text-lg text-[#7F7564] max-w-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          Pan-Asian flavours crafted with care.
          A curated menu inspired by the soul of Asia
        </p>

        <div
          className="pt-4"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          
          {/* <button className="px-6 py-3 bg-[#393E46] text-white rounded-full hover:bg-[#7F7564] shadow-md transition-all duration-300">
            Book a Table
          </button> */}
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div
        className="w-full md:w-1/2 h-80 md:h-screen"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
      >
        <img
          src="/dimsum.webp"
          alt="Delicious Asian Food"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Homepage;
