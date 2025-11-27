import React from "react";
// import {  } from "framer";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  }),
};

const ContactUs = () => {
  return (
    <section className="bg-white min-h-screen px-6 md:px-16 lg:px-32 py-5 text-[#192436] relative overflow-hidden">
      
      {/* Decorative Divider Image */}
      {/* <div className="flex justify-center mb-12">
        <img
          src="/de.png" // 👈 Replace with your image path if different
          alt="Section Divider"
          className="w-20 h-20 opacity-100"
        />
      </div> */}

      <div
        className="max-w-7xl mx-auto mb-10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        custom={0}
      >
        {/* <p className="text-center text-lg text-[#192436]">
          Have questions, feedback, or want to make a reservation? Reach out to us through this form and we’ll get back to you soon.
        </p> */}
      </div>

      <h2
        className="text-5xl font-extrabold mb-16 text-center text-[#192436]"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        custom={0.2}
      >
        Locations
      </h2>

      {/* <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 justify-center"> */}
        {/* Address */}
        {/* <div 
          className="bg-white rounded-2xl p-8 shadow-lg cursor-default text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0.4}
          whileHover={{
            backgroundColor: "#192436",
            color: "#ffffff",
            transition: { duration: 0.3, ease: "easeOut" },
          }}
        >
          <h3 className="text-2xl font-semibold mb-4">Address</h3>
          <p>📍 VG69+XQM Galangal - The PAN Asian Kitchen,<br />Khade Bazar, Belagavi,<br />Karnataka 590001</p>
        </div> */}

        {/* Phone */}
        {/* <div 
          className="bg-white rounded-2xl p-8 shadow-lg cursor-default text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0.6}
          whileHover={{
            backgroundColor: "#192436",
            color: "#ffffff",
            transition: { duration: 0.3, ease: "easeOut" },
          }}
        >
          <h3 className="text-2xl font-semibold mb-4">Phone</h3>
          <p>📞 +91 98765 43210</p>
        </div> */}

        {/* Email */}
        {/* <div 
          className="bg-white rounded-2xl p-8 shadow-lg cursor-default text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0.8}
          whileHover={{
            backgroundColor: "#192436",
            color: "#ffffff",
            transition: { duration: 0.3, ease: "easeOut" },
          }}
        >
          <h3 className="text-2xl font-semibold mb-4">Email</h3>
          <p>✉️ hello@example.com</p>
        </div> */}

        {/* Hours */}
        {/* <div 
          className="bg-white rounded-2xl p-8 shadow-lg cursor-default text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1.0}
          whileHover={{
            backgroundColor: "#192436",
            color: "#ffffff",
            transition: { duration: 0.3, ease: "easeOut" },
          }}
        >
          <h3 className="text-2xl font-semibold mb-4">Hours</h3>
          <p>⏰ Mon – Fri: 9 AM – 6 PM</p>
        </div>
      </div> */}

      {/* Google Maps */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Kolhapur */}
        <div
          className="rounded-2xl overflow-hidden shadow-lg h-80"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1.2}
        >
          {/* <iframe
            title="Kolapur Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15268.71032114175!2d74.22991183220938!3d16.691247095847405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc17e6778c7b07d%3A0x2a6d5cfc46146f33!2sKolhapur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1688152832213!5m2!1sen!2sin"
            width="100%"
            height="100%"
            loading="lazy"
            style={{ border: 0 }}
            allowFullScreen=""
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe> */}
          <div style={{ width: "100%", height: "350px" }}>
  <iframe
    title="Galangal – The Pan Asian Kitchen Location"
    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15089.47018537559!2d74.2472294!3d16.7063402!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc10192d0d46ab7%3A0x10235e9c99b5edbf!2sGalangal%20-%20The%20Pan%20Asian%20Kitchen%20(Kolhapur)!5e0!3m2!1sen!2sin!4v1688152832213!5m2!1sen!2sin"
    width="100%"
    height="100%"
    style={{ border: "0" }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade">
  </iframe>
</div>

        </div>

        {/* Belgaum */}
        <div
          className="rounded-2xl overflow-hidden shadow-lg h-80"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={1.4}
        >
          {/* <iframe
            title="Belgaum Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3873.936452815198!2d74.51193351410034!3d15.849702289259962!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf3f378b5f212b%3A0x345d9110e947f4bc!2sBelgaum%2C%20Karnataka%20590001!5e0!3m2!1sen!2sin!4v1688151970932!5m2!1sen!2sin"
            width="100%"
            height="100%"
            loading="lazy"
            style={{ border: 0 }}
            allowFullScreen=""
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe> */}

 <iframe
  title="Belgaum Location"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3837.888349014265!2d74.51683417447882!3d15.862464444941297!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf677c12f20bbb%3A0x520bc18534146fa1!2sGalangal%20-%20The%20Pan%20Asian%20Kitchen!5e0!3m2!1sen!2sin!4v1763788905119!5m2!1sen!2sin"
  width="100%"
  height="100%"
  loading="lazy"
  style={{ border: 0 }}
  allowFullScreen=""
  referrerPolicy="no-referrer-when-downgrade"
/>


        </div>
      </div>
    </section>
  );
};

export default ContactUs;
