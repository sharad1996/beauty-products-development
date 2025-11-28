import logo from "./logo.svg";
import "./App.css";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Booking from "./pages/Booking";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import AdminDashboard from "./pages/AdminDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/protectedRoutes";
import CustomerRoute from "./components/CustomerRoute";
import AdminRoute from "./components/AdminRoute";

function App() {
  return (
    <div className=" bg-lime-100">
      <Navbar />
      <div className="">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/services" element={<Services />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* create protected route */}

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminRoute>
                  <AdminDashboard />
                </AdminRoute>
              </ProtectedRoute>
            }
          />

          <Route
            path="/customer"
            element={
              <ProtectedRoute>
                <CustomerRoute>
                  <CustomerDashboard />
                </CustomerRoute>
              </ProtectedRoute>
            }
          />
          {/* unAuthorized user */}
        </Routes>
      </div>
    </div>
  );
}

export default App;
