import React from "react";

export default function Contact() {
  return (
    <div className="w-full min-h-screen bg-lime-100 px-6 md:px-16 ">
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-center mb-2 md:mb-0 font-semibold text-xl md:text-4xl text-gray-600  md:text-left">
          Contact Us
        </h1>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-wide">
          KEEP IN TOUCH WITH US
        </h1>
        <p className="mt-4 text-gray-600 leading-relaxed max-w-2xl mx-auto">
          Stay connected with us for the latest updates and exclusive offers.
          Follow us on social media or sign up for our newsletter.
        </p>
      </div>

      {/* 3 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center mt-4 mb-4">
        {/* Office */}
        <div className="space-y-4">
          <div className="mx-auto w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center">
            {/* icon */}
            <span className="text-orange-500 text-4xl">📍</span>
          </div>

          <h2 className="text-xl font-semibold tracking-wide">Office</h2>

          <p className="text-gray-600 leading-relaxed">
            16th Floor, Empire Heights, Tower A, Business Bay,
            <br />
            Dubai, UAE
          </p>
        </div>

        {/* Contact */}
        <div className="space-y-4">
          <div className="mx-auto w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center">
            <span className="text-orange-500 text-4xl">📞</span>
          </div>

          <h2 className="text-xl font-semibold tracking-wide">Contact</h2>

          <p className="text-gray-600 leading-relaxed">
            <strong>Mobile:</strong> +971507780394
            <br />
            <strong>Phone:</strong> +97142959047
            <br />
            <strong>E-mail:</strong> info@alluringauras.com
          </p>
        </div>

        {/* Hours */}
        <div className="space-y-4 mb-4">
          <div className="mx-auto w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center">
            <span className="text-orange-500 text-4xl">⏰</span>
          </div>

          <h2 className="text-xl font-semibold tracking-wide">Open Hours</h2>

          <p className="text-gray-600 leading-relaxed">
            Monday-Saturday: 9:00 am - 6:00pm <br />
            Sunday: Close
          </p>
        </div>
      </div>
      {/* used for Mapping */}
      <div className="w-full h-[400px] rounded-xl overflow-hidden px-10 py-10">
        <iframe
          title="Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.XXXXXX!2d55.XXXXX!3d25.0XXXXX!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f4347XXXXX%3A0xXXXXXXXX!2sEmpire%20Heights%20Tower%20B%2C%20Business%20Bay%2C%20Dubai!5e0!3m2!1sen!2sus!4v1700000000000"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      {/* FORM SECTION */}
      <div className="mt-20 max-w-2xl mx-auto bg-orange-100 shadow-lg rounded-xl p-6">
        <h2 className="text-2xl font-semibold text-center  tracking-wide">
          DROP US A LINE
        </h2>
        <p className="text-sm text-gray-500 mt-3 mb-7 text-center">
          Complete the form below, and our team will promptly reach out to you.
        </p>

        <form className="space-y-6 bg-yellow-50">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border bg-yellow-50 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full bg-yellow-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="w-full bg-yellow-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full bg-yellow-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition mb-5">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
