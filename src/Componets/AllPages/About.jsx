import React from "react";
// import { } from "framer-;


// const founderImage = "/galangal1.png";
const founderImage = 
"https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/2eeb3667-a057-4dba-98eb-18fa685ff698.png"; // Founder image URL
// const decorativeBlob =
//   "https://placehold.co/600x600/a9987d/ffffff?text=+"; // Decorative blob with muted gold on white background

const coreValuesData = [
  {
    title: "Quality",
    description:
      "We strive for the highest standard in food quality, service, and ambiance, ensuring every guest has an exceptional dining experience.",
    imgSrc:
      "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/26bf0d05-7f2e-44d6-829a-a3886c7423e2.png",
    alt: "Excellence",
  },
  {
    title: "Ambiance",
    description:
      "We offer more than just food; we create an experience with elegant design, soft lighting, and a relaxed vibe that embodies Pan-Asian dining.",
    imgSrc:
      "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/cda19bde-7fe0-429b-bf7b-24207775e976.png",
    alt: "Ambiance",
  },
  {
    title: "Culture",
    description:
      "Honoring the rich & diverse culinary culture of Asia, we incorporate authentic ingredients, recipes and techniques into our dishes.",
    imgSrc:
      "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1e1c1dd2-395b-460a-a8f5-60bce501254e.png",
    alt: "Culture",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  }),
};

export default function AboutUs({ includeCoreValues = true }) {
  return (
    <section className="relative bg-white min-h-screen px-6 md:px-16 lg:px-32 py-10 overflow-hidden text-[#192436]">
      {/* Decorative Background Blob */}
      {/* <img
        src={decorativeBlob}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-[-200px] left-[-150px] w-[500px] opacity-20 animate-slow-spin"
        style={{ animationDuration: "60s" }}
      /> */}

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Founder Image */}
        <div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          variants={fadeUp}
          className="flex justify-center md:justify-start"
        >
          <img
            src={founderImage}
            alt="Mr. Irshad - Founder"
            className="rounded-3xl shadow-2xl max-w-xs md:max-w-sm filter brightness-100"
          />
          
        </div>

        {/* Founder Text */}
        <div>
          <h1
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.2}
            className="text-5xl font-extrabold mb-6 leading-tight"
            style={{ color: "#a9987d" }} // Muted gold for the heading
          >
            About Galangal
          </h1>

          <p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.4}
            className="text-lg mb-6 leading-relaxed"
            style={{ color: "#192436" }} // Dark color for readability
          >
            Galangal is a sophisticated Pan-Asian restaurant dedicated to delivering authentic and bold flavors that celebrate Asia's rich culinary heritage. Our curated menu offers bursts of delightful spice, piquant sauces, and a perfect blend of textures that enthrall your palate.
          </p>

          <p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.6}
            className="text-lg leading-relaxed"
            style={{ color: "#192436" }} // Dark color for readability
          >
            Inspired by traditional Southeast Asian and Indian subcontinent influences, Galangal strives to provide a memorable dining experience with fresh ingredients, exceptional service, and an ambiance that embodies the essence of Pan-Asian culture.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
        {[
          {
            title: "Our Mission",
            content:
              "To provide authentic and diverse pan-Asian dining experiences that celebrate the rich flavours and culinary traditions of Asia, using fresh, high-quality ingredients while ensuring exceptional service.",
          },
          {
            title: "Our Vision",
            content:
              "To be the leading destination for pan-Asian cuisine in Belgaum, inspiring love for Asian culture through food, fostering community connections, and promoting culinary exploration.",
          },
        ].map(({ title, content }, idx) => (
          <div
            key={title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.7 + idx * 0.2}
            className="bg-[#192436] rounded-2xl p-8 shadow-xl hover:scale-[1.03] transition-transform duration-500 cursor-default"
            style={{ color: "#dee2e8ff" }} // Dark color for readability
          >
            <h2 className="text-2xl font-bold mb-4">{title}</h2>
            <p className="leading-relaxed text-[#E6D5B8]">{content}</p>
          </div>
        ))}
      </div>

      
 {/* duplicate
<div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
  {[
    {
      title: "Kids Friendly",
      content: "A welcoming environment with comfortable seating and a joyful ambiance.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10 mb-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 14a3 3 0 1 1-6 0m9.75-2.25a8.998 8.998 0 0 1-15.5 0M12 4.5v.008" />
        </svg>
      ),
    },
    {
      title: "Parking Available",
      content: "Convenient parking space for a stress-free visit.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10 mb-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6h-5a.5.5 0 0 0-.5.5v11a.5.5 0 0 0 .5.5h5a4.5 4.5 0 0 0 0-9h-4m4 0H12" />
        </svg>
      ),
    },
    {
      title: "Veg / Non-Veg Options",
      content: "Wide range of delicious veg & non-veg Asian dishes to enjoy.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10 mb-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m-7.5 7.5V4.5" />
        </svg>
      ),
    },
    {
      title: "Takeaway Available",
      content: "Order and pick up your favorite meals on the go.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-10 h-10 mb-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v13h18V7M3 7l3-4h12l3 4M8 11h8" />
        </svg>
      ),
    },
  ].map(({ title, content, icon }, idx) => (
    <div
      key={title}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={0.7 + idx * 0.2}
      className="bg-[#a9987d] rounded-2xl p-8 shadow-xl hover:scale-[1.03] transition-transform duration-500 cursor-default"
      style={{ color: "#dee2e8ff" }}
    >
      <div className="flex flex-col items-start">
        {icon}
        <h2 className="text-2xl font-bold mb-3">{title}</h2>
        <p className="leading-relaxed">{content}</p>
      </div>
    </div>
  ))}
</div> */}

{/* Facilities Cards Section */}
<div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
  {[
    {
      title: "Kids Friendly",
      content: "A welcoming environment with comfortable seating and a joyful ambiance.",
      imgSrc: "/child.png",
    },
    {
      title: "Parking Available",
      content: "Convenient parking space for a stress-free visit.",
      imgSrc:  "/Parking.png",
    },
    {
      title: "Veg / Non-Veg Options",
      content: "Wide range of delicious veg & non-veg Asian dishes to enjoy.",
      imgSrc: "/Veg and Non Veg.png",
    },
    {
      title: "Takeaway Available",
      content: "Order and pick up your favorite meals on the go.",
      imgSrc: "/Takeaway.png",
    },
  ].map(({ title, content, imgSrc }, idx) => (
    <div
      key={title}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      custom={0.7 + idx * 0.2}
      className="bg-[#a9987d] rounded-3xl p-4 shadow-lg hover:scale-[1.05] transition-transform duration-500 cursor-default flex flex-col items-center text-center text-[#dee2e8]"
    >
      <img
        src={imgSrc}
        alt={title}
        className="w-14 h-14 mb-5 object-contain"
      />
      <h2 className="text-2xl font-bold mb-3">{title}</h2>
      <p className="leading-relaxed">{content}</p>
    </div>
  ))}
</div>



      {/* Core Values (conditionally rendered) */}
      {includeCoreValues && (
        <div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
          {coreValuesData.map(({ title, description, imgSrc, alt }, idx) => (
            <div
              key={title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.9 + idx * 0.2}
              className="bg-[#192436] rounded-2xl p-6 shadow-xl hover:scale-[1.04] transition-transform duration-400 cursor-default flex flex-col items-center text-center"
              style={{ color: "#dee2e8ff", marginTop: idx % 2 === 0 ? "2rem" : "0", marginBottom: idx % 2 === 1 ? "2rem" : "0" }} // Alternating margin
            >
              <img
                src={imgSrc}
                alt={alt}
                className="w-40 h-40 mb-6 object-cover rounded-2xl shadow-md"
                loading="lazy"
              />
              <h3 className="text-xl font-semibold mb-3">{title}</h3>
              <p className="text-[#E6D5B8]">{description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Closing Statement */}
      <div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        custom={1.5}
        className="max-w-4xl mx-auto mt-24 text-center px-6"
        style={{ color: "#192436" }} // Dark color for readability
      >
        <h3 className="text-3xl font-semibold mb-6" style={{ color: "#a9987d" }}>
          Bon Appétit!
        </h3>
        <p className="leading-relaxed text-lg">
          At Galangal, your taste buds are in for a treat! Pan-Asian cuisines are among the world's best, universally acclaimed for bursts of spice, piquant sauces, and sublime contrasts of flavours and textures. Experience an epicurean journey through the vast tastes of the Orient.
        </p>
      </div>

      {/* Decorative Blob Bottom Right */}
      {/* <img
        src={decorativeBlob}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-[-300px] right-[-200px] w-[500px] opacity-10 animate-slow-spin"
        style={{ animationDuration: "80s" }}
      /> */}

      {/* Custom animation speed */}
      <style>
        {`
          @keyframes slow-spin {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
          .animate-slow-spin {
            animation: slow-spin linear infinite;
          }
        `}
      </style>
    </section>
  );
}
