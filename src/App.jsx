import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeaturedProducts from "./components/FeaturedProducts";
import RepairServices from "./components/RepairServices";
import RepairBooking from "./pages/RepairBooking";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import Cart from "./pages/Cart";

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <RepairServices />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/repairs" element={<RepairBooking />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
         path="/forgot-password"
          element={<ForgotPassword />}
       />
       <Route
         path="/reset-password"
         element={<ResetPassword />}
       />
      </Routes>
    </>
  );
}

export default App;