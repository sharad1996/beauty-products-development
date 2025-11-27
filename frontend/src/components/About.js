import React from "react";
import aboutImage from "../assets/photo-1557170334-a9632e77c6e4.avif";
import img1 from "../assets/about-banner.jpg";
import img2 from "../assets/small-banner.jpg";
import imgLogo from "../assets/istockphoto-1202132559-612x612.jpg";
import imgLogo2 from "../assets/delivery.avif";
import imgLogo3 from "../assets/yellow-best-price-sale-label-260nw-510335656.webp";
function About() {
  return (
    <div className="w-full min-h-screen bg-amber-100  px-10">
      {/* Heading */}
      <h1 className="text-4xl md:text-6xl font-bold text-gray-600 mb-4 text-left max-w-6xl w-full">
        About Us
      </h1>

      {/* Subheading */}
      <p className="text-xl font-semibold md:text-2xl text-gray-600 mb-10 max-w-6xl w-full text-left">
        Where Beauty Meets Elegance
      </p>

      {/* Image and Text */}
      <div className="flex flex-col md:flex-row gap-10 max-w-6xl w-full items-start">
        {/* Left Images */}
        <div className="md:w-1/2  w-full gap-6">
          <img
            src={aboutImage}
            alt="Alluring Auras"
            className=" shadow-lg object-cover w-full h-[350px]"
          />
        </div>

        {/* Right Text Content */}
        <div className="md:w-1/2 text-black ">
          <h1 className="text-3xl font-medium font-serif mb-4 ">
            Finest Branded Perfumes & Cosmetics
          </h1>

          <p className="text-sm font-serief tracking-wide leading-loose">
            <strong>Alluring Auras</strong>, your premier destination for the
            finest branded perfumes and cosmetics in Dubai. As a leading
            retailer and wholesaler, we pride ourselves on offering an
            exceptional selection of high-quality authentic products that cater
            to your every beauty need. Our curated collection features
            world-renowned brands such as Tom Ford, Ariana Grande, Armani, MAC,
            Acqua Di Parma, Burberry etc ensuring that you have access to the
            best in the industry. At Alluring Auras, we believe that luxury
            should be accessible to everyone. Our expertly chosen range of
            branded perfumes and cosmetics is designed to enhance your natural
            beauty and elevate your daily routine. Every product at Alluring
            Auras is 100% authentic, sourced directly from the brand
          </p>
        </div>
      </div>

      {/* their i have make three pointes  */}
      <div className=" mt-20 mb-20  grid text-center px-3 grid-cols-3 gap-x-12">
        {/* fisrt card */}
        <div className="flex flex-col px-6">
          {/* div for image */}
          <div className="mt-8 mb-4">
            <img
              src={imgLogo}
              alt=""
              className="rounded-full w-[100px] h-[100px] mx-auto"
            />
          </div>

          {/* div for heading and text */}
          <div className="">
            <h1 className="mt-10  mb-4 text-3xl font-serief">100% Authentic</h1>

            <p className="text-sm font-serief ">
              All products are guaranteed 100% authentic, ensuring you receive
              genuine luxury and quality with every purchase.
            </p>
          </div>
        </div>

        {/* second card */}
        <div className="flex flex-col px-6">
          {/* div for image */}
          <div className="mt-8 mb-4">
            <img
              src={imgLogo3}
              alt=""
              className="rounded-full w-[100px] h-[100px] mx-auto"
            />
          </div>

          {/* div for heading and text */}
          <div className=" ">
            <h1 className="mt-10  mb-4 text-3xl font-serief"> Best Prices</h1>

            <p className="text-sm font-serief ">
              Enjoy the best prices on premium branded perfumes and cosmetics,
              where luxury meets affordability without compromising quality.
            </p>
          </div>
        </div>

        {/* third card */}
        <div className="flex flex-col px-6">
          {/* div for image */}
          <div className="mt-8 mb-4">
            <img
              src={imgLogo2}
              alt=""
              className="rounded-full w-[100px] h-[100px] mx-auto"
            />
          </div>

          {/* div for heading and text */}
          <div className=" ">
            <h1 className="mt-10  mb-4 text-3xl font-serief">Fast Delivery</h1>

            <p className="text-sm font-serief ">
              Experience swift and reliable delivery. Your satisfaction is our
              priority, ensuring your favorite product reach you promptly.
            </p>
          </div>
        </div>
      </div>

      {/* two iamges about brand */}
      <div className="flex md:flex-row flex-col gap-8 ">
        {/* 1st img */}
        <img
          src={img1}
          alt=""
          className="shadow-lg object-cover w-[700px] h-[350px]"
        />

        <img
          src={img2}
          alt=""
          className="shadow-lg object-cover md:w-[500px] md:h-[350px] w-[500px] h-[250px]"
        />
      </div>

      {/* about text */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-10 py-16 font-serief mb-10">
        {/* first column */}
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold tracking-wide">NICHE BRANDS</h1>

          <p className="leading-relaxed text-gray-700">
            High – end artisanal fragrances that tell a story with each scent.
            Each brand is handpicked by our experienced team, allowing us to
            distribute limited edition wholesale niche perfumes that are deeply
            rooted in exclusivity and originality.
          </p>
        </div>

        {/* second col */}
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold tracking-wide">MASS BRANDS</h1>

          <p className="leading-relaxed text-gray-700">
            Outstanding fragrance with blissful and captivating scent permeated
            with everything luxe and elegant. We provide a variety of wholesale
            mass perfumes from renowned brands across the globe at the most
            competitive prices in the market.
          </p>
        </div>

        {/* THIRD COL */}
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold tracking-wide">COSMETICS</h1>

          <p className="leading-relaxed text-gray-700">
            We proudly carry an extensive selection of top-tier cosmetics
            brands. From iconic names like MAC and Armani to innovative
            newcomers, our collection ensures you’ll find the perfect products
            to enhance your beauty routine.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
