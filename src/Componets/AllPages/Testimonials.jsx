// import React from "react";

// const testimonials = [
//   {
//     name: "Vaishali Kadeli",
//     text: "I have ordered veg pad thai noodles.. the taste was awesome.. chopsticks gives more asian vibes to the dish... side dishes were awesome . Taste wise great ... 🫡🫡Food: 5/5  |  Service: 5/5Vegetarian optionsAsian dishes options are good . recommend!",
//   },
//   {
//     name: "Saniya Kakade",
//     text: "Food so amazing with delicious taste with authentic touch.People so amazing here gave us good service and also a warm welcome 🤗.loved it ❤️",
//   },
//   {
//     name: "Sudhakar Shetty",
//     text: "The Husband and wife team is too good... The greenery inside makes it so lovely and beautiful.",
//   },
//   {
//     name: "Vaishali Kadeli",
//     text: "I have ordered veg pad thai noodles.. the taste was awesome.. chopsticks gives more asian vibes to the dish... side dishes were awesome . Taste wise great ... 🫡🫡Food: 5/5  |  Service: 5/5Vegetarian optionsAsian dishes options are good . recommend!",
//   },
//   {
//     name: "Saniya Kakade",
//     text: "Food so amazing with delicious taste with authentic touch.People so amazing here gave us good service and also a warm welcome 🤗.loved it ❤️",
//   },
//   {
//     name: "Sudhakar Shetty",
//     text: "The Husband and wife team is too good... The greenery inside makes it so lovely and beautiful.",
//   },
// ];

// export default function Testimonials() {
//   return (
//     <section className="bg-[#a9987d] py-20 px-6 md:px-24">
//       <h2 className="text-4xl md:text-5xl font-extrabold text-center text-[#222831] mb-16 tracking-wide">
//         What Our <span className="text-white">Customer Say</span>
//       </h2>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
//         {testimonials.map((t, i) => (
//           <div
//             key={i}
//             className="relative bg-white rounded-3xl p-10 shadow-2xl overflow-hidden group min-h-[460px] transition-transform hover:scale-[1.03]"
//           >
//             {/* Hover Background Animation */}
//             <div className="absolute bottom-0 left-0 w-full h-full bg-[#192436] translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out z-0" />

//             {/* Testimonial Content */}
//             <div className="relative z-10 flex flex-col justify-between h-full text-[#222831] group-hover:text-white transition-colors duration-500">
//               {/* Stars */}
//               <div className="flex mb-6 text-yellow-400 text-4xl">
//                 {Array(5)
//                   .fill(0)
//                   .map((_, idx) => (
//                     <span key={idx}>★</span>
//                   ))}
//               </div>

//               {/* Review Text */}
//               <p className="text-[16px] leading-relaxed mb-6">{t.text}</p>

//               {/* Customer Name */}
//               <p className="font-semibold text-lg">{t.name}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }


import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Vaishali Kadeli",
    text: "I have ordered veg pad thai noodles.. the taste was awesome.. chopsticks gives more asian vibes to the dish... side dishes were awesome . Taste wise great ... 🫡🫡Food: 5/5  |  Service: 5/5Vegetarian optionsAsian dishes options are good . recommend!",
  },
  {
    name: "Saniya Kakade",
    text: "Food so amazing with delicious taste with authentic touch.People so amazing here gave us good service and also a warm welcome 🤗.loved it ❤️",
  },
  {
    name: "Sudhakar Shetty",
    text: "Great Authentic South Asian Food.Both vegetarian and non vegetarian options available in Sushi and other dishes. The greenery inside makes it so lovely and beautiful.",
  },
  {
    name: "Rajendra Hegde",
    text: "Fantastic ambiance, delicious food, and excellent service! A must-try spot for anyone looking for a great dining experience.",
  },
  {
    name: "Mitali Lad",
    text: "Excellent food and service. Sanidul Islam offered great service. The quality of food was excellent. Definitely recommend to visit with family and friends.❤️",
  },
  {
    name: "Ajay Kolekar",
    text: "One of the most underrated asian cuisine restaurants in Kolhapur. This place serves nearly authentic asian food; the staff is polite and quick",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#a9987d] py-20 px-6 md:px-24">
      <h2 className="text-4xl md:text-5xl font-extrabold text-center text-[#222831] mb-16 tracking-wide">
        What Our <span className="text-white">Customer Say</span>
      </h2>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={30}
        loop={true}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {testimonials.map((t, i) => (
          <SwiperSlide key={i}>
            <div className="relative bg-white rounded-3xl p-10 shadow-2xl overflow-hidden group min-h-[460px] transition-transform hover:scale-[1.03]">
              <div className="absolute bottom-0 left-0 w-full h-full bg-[#192436] translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-in-out z-0" />
              <div className="relative z-10 flex flex-col justify-between h-full text-[#222831] group-hover:text-white transition-colors duration-500">
                <div className="flex mb-6 text-yellow-400 text-4xl">
                  {Array(5).fill(0).map((_, idx) => (
                    <span key={idx}>★</span>
                  ))}
                </div>
                <p className="text-[16px] leading-relaxed mb-6">{t.text}</p>
                <p className="font-semibold text-lg">{t.name}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
