import React from "react";

export default function Contact() {
  return (
    <div className="w-full min-h-screen bg-lime-100 px-6 md:px-16 ">
      {/* Heading */}
      <div className="text-center">
        <h1 className="text-center mb-2 md:mb-0 font-semibold text-4xl md:text-6xl text-gray-600  md:text-left">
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
        <div className="space-y-4">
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

      {/* FORM SECTION */}
      <div className="mt-20 max-w-3xl mx-auto bg-orange-100 shadow-lg rounded-xl p-8">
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
