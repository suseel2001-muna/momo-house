import { Route, Routes } from "react-router-dom";
import About from "../../pages/About";
import Allergy from "../../pages/Allergy";
import Contact from "../../pages/Contact";
import Home from "../../pages/Home";
import Login from "../../pages/Login";
import Menu from "../../pages/Menu";
import Profile from "../../pages/Profile";
import Register from "../../pages/Register";
import Service from "../../pages/Service";
import ProductDetail from "../../pages/ProductDetail";
import CartPage from "../../pages/CartPage";
import Payment from "../../pages/Payment";
import Success from "../../pages/Sucess";
import Failure from "../../pages/Failure";

export default function AppRoutes() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/allergy" element={<Allergy />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/register" element={<Register />} />
        <Route path="/service" element={<Service />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/cartPage" element={<CartPage />} />

        <Route path="/success" element={<Success />} />
        <Route path="/failure" element={<Failure />} />

        <Route path="/productDetail" element={<ProductDetail />} />
      </Routes>
    </div>
  );
}
