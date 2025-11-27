import { Link } from "react-router-dom";
import image from "../assets/210logo.png";

function Navbar({ scrollToAbout, scrollToContact, scrollToFooter }) {
  return (
    <div className="bg-lime-100">
      <nav className="relative p-10 shadow-md bg-black text-white flex justify-between items-center">
        <img
          src={image}
          alt="logo"
          className="absolute left-4 top-1/2 -translate-y-1/2 object-cover"
        />

        {/* NAV LINKS */}
        <div className="space-x-6 mx-auto text-lg">
          <Link to="/" className="hover:text-slate-400">
            Home
          </Link>

          <Link to="/services" className="hover:text-slate-400">
            Services
          </Link>

          {/* Scroll buttons */}
          <button onClick={scrollToAbout} className="hover:text-slate-400">
            About
          </button>

          <button onClick={scrollToContact} className="hover:text-slate-400">
            Contact
          </button>

          <button onClick={scrollToFooter} className="hover:text-slate-400">
            Footer
          </button>

          <Link to="/booking" className="hover:text-slate-400">
            Booking
          </Link>
        </div>

        {/* RIGHT BUTTONS */}
        <div className="space-x-4">
          <Link
            to="/register"
            className="px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-sm hover:bg-sky-800"
          >
            Register
          </Link>

          <Link
            to="/login"
            className="px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-sm hover:bg-sky-800"
          >
            Login
          </Link>
        </div>
      </nav>

      <div className="text-black">
        <h1 className="text-4xl text-center font-semibold text-rose-400 hover:text-orange-600 cursor-pointer py-4 font-serif">
          BUY NOW, PAY LATER{" "}
        </h1>
      </div>
    </div>
  );
}

export default Navbar;
