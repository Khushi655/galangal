// import React from "react";

// const Footer = () => {
//   return (
//     <footer className="bg-[#222831] text-[#F7E7DC] py-16 px-6 md:px-20 text-base leading-relaxed">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
//         {/* Logo & Description */}
//         <div className="flex flex-col items-start">
//           <img
//             src="./logo2.png" // Direct path from public folder
//             alt="Galangal Logo"
//             className="w-40 md:w-48 lg:w-56 mb-9" // Bigger responsive logo
//           />
//           <p className="text-sm md:text-base max-w-xs">
//             Authentic Pan Asian flavors crafted with passion and fresh ingredients. Visit us for an unforgettable dining experience.
//           </p>
//         </div>

//         {/* Quick Links */}
//         <div>
//           <h3 className="font-semibold text-xl mb-4 ml-15">Quick Links</h3>
//           <ul className="space-y-2 text-sm md:text-base ml-15">
//             <li><a className="hover:underline" href="/">Home</a></li>
//             <li><a className="hover:underline" href="/menu">Menu</a></li>
//             <li><a className="hover:underline" href="/about">About Us</a></li>
//             <li><a className="hover:underline" href="/contact">Contact</a></li>
//             <li><a className="hover:underline" href="/reservations">Reservations</a></li>
//             <li><a className="hover:underline" href="/gallery">Gallery</a></li>
//           </ul>
//         </div>

//         {/* Contact Info */}
//         <div>
//           <h3 className="font-semibold text-xl mb-4">Contact</h3>
//           <ul className="space-y-2 text-sm md:text-base">
//             {/* <li>📍 Pb Road, opposite Market Police Station, Khade Bazar, Belagavi, Karnataka 590001</li> */}
//             <li>📍5517B, 1A, Shop 2 And 3, Tararani Chowk, Kawla Naka, Tarabhai Park, Kolhapur
//                {/* <a
//               href="https://www.google.co.in/maps/place/Galangal+-+The+Pan+Asian+Kitchen+(Kolhapur)/@16.7062541,74.244711,17z/data=!3m1!4b1!4m6!3m5!1s0x3bc10192d0d46ab7:0x10235e9c99b5edbf!8m2!3d16.706249!4d74.2472859!16s%2Fg%2F11sf4kwzb0?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D"
//               target="_blank"
//               aria-label="Maps Link"
//               className="hover:text-white transition-colors duration-200"
//             ></a> */}
//             </li>
//             <li>📞 +91 98765 43210</li>
//             {/* <li>✉️ hello@example.com</li> */}
//             <li>⏰ Mon – Fri: 9am – 6pm</li>
//           </ul>
//         </div>

//         {/* Social Media */}
//         <div>
//           <h3 className="font-semibold text-xl mb-4">Follow Us</h3>
//           <div className="flex space-x-6 text-3xl">
//             <a
//               href="https://www.facebook.com/galangal.asiakitchen/"
//               target="_blank"
//               aria-label="Facebook"
//               className="hover:text-white transition-colors duration-200"
//             >
//               <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
//                 <path d="M22 12.07c0-5.52-4.48-10-10-10S2 6.55 2 12.07c0 4.98 3.66 9.1 8.44 9.88v-6.99h-2.54v-2.89h2.54V9.9c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.2 2.23.2v2.46h-1.25c-1.23 0-1.62.77-1.62 1.56v1.87h2.77l-.44 2.89h-2.33v6.99C18.34 21.17 22 17.06 22 12.07z" />
//               </svg>
//             </a>
//             <a
//               // href="https://www.instagram.com/galangal.asiakitchen/"
//                href="https://www.instagram.com/galangal_kolhapur/"
//               target="_blank"
//               aria-label="Instagram"
//               className="hover:text-white transition-colors duration-200"
//             >
//               <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
//                 <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5a3.75 3.75 0 003.75-3.75v-8.5A3.75 3.75 0 0016.25 4h-8.5zm8.75 1.5a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
//               </svg>
//             </a>
//           </div>
//         </div>
//       </div>

//       <div className="text-center text-sm mt-12 text-[#F7E7DC]/80">
//         &copy; {new Date().getFullYear()} Galangal Pan Asian Kitchen. All rights reserved.
//       </div>
//     </footer>
//   );
// };

// export default Footer;


import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#222831] text-[#F7E7DC] py-16 px-6 md:px-20 text-base leading-relaxed">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* Logo & Description */}
        <div className="flex flex-col items-start">
          <img
            src="./logo2.webp"
            alt="Galangal Logo"
            className="w-40 md:w-48 lg:w-56 mb-9"
          />
          <p className="text-sm md:text-base max-w-xs">
            {/* Authentic Pan Asian flavors crafted with passion and fresh ingredients. */}
            Visit us for an unforgettable dining experience.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-xl mb-4 ml-15">Quick Links</h3>
          <ul className="space-y-2 text-sm md:text-base ml-15">
            <li><a className="hover:underline" href="/">Home</a></li>
            <li><a className="hover:underline" href="/menu">Menu</a></li>
            <li><a className="hover:underline" href="/about">About Us</a></li>
            <li><a className="hover:underline" href="/reservations">Reservations</a></li>
            <li><a className="hover:underline" href="/gallery">Gallery</a></li>
          </ul>
        </div>

        {/* 📍 Location Section */}
        <div>
          <h3 className="font-semibold text-xl mb-4">Location</h3>
          <ul className="space-y-4 text-sm md:text-base">
            
            {/* Kolhapur */}
            <li className="font-semibold text-lg">Kolhapur</li>
            <li>
              📍 5517B, 1A, Shop 2 And 3, Tararani Chowk, Kawla Naka,
              Tarabhai Park, Kolhapur
            </li>

            {/* Belgaum */}
            <li className="font-semibold text-lg mt-3">Belgaum</li>
            <li>
              📍 Pb Road, opposite Market Police Station, Khade Bazar,
              Belagavi, Karnataka 590001
            </li>

          </ul>
        </div>

        {/* Social Media + Contact Moved Here */}
        <div>
          <h3 className="font-semibold text-xl mb-4">Follow Us</h3>
          <div className="flex space-x-6 text-3xl">
            <a
              href="https://www.facebook.com/galangal.asiakitchen/"
              target="_blank"
              aria-label="Facebook"
              className="hover:text-white transition-colors duration-200"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path d="M22 12.07c0-5.52-4.48-10-10-10S2 6.55 2 12.07c0 4.98 3.66 9.1 8.44 9.88v-6.99h-2.54v-2.89h2.54V9.9c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.2 2.23.2v2.46h-1.25c-1.23 0-1.62.77-1.62 1.56v1.87h2.77l-.44 2.89h-2.33v6.99C18.34 21.17 22 17.06 22 12.07z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/galangal_kolhapur/"
              target="_blank"
              aria-label="Instagram"
              className="hover:text-white transition-colors duration-200"
            >
              <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
                <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5a3.75 3.75 0 003.75-3.75v-8.5A3.75 3.75 0 0016.25 4h-8.5zm8.75 1.5a1 1 0 110 2 1 1 0 010-2zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
              </svg>
            </a>
          </div>

          {/* Contact Added Here */}
          <h3 className="font-semibold text-xl mt-6 mb-3">Contact</h3>
          <ul className="space-y-2 text-sm md:text-base">
            <li>📞 +91 7066022789 (Kolhapur) </li>
            <li>📞 +91 8312400133 (Belgaum)</li>
            <li>⏰ Mon – Fri: 9am – 6pm</li>
          </ul>
        </div>
      </div>

      <div className="text-center text-sm mt-12 text-[#F7E7DC]/80">
        &copy; {new Date().getFullYear()} Galangal. All rights reserved.Design & Developed by Social Santa.
      </div>
    </footer>
  );
};

export default Footer;
