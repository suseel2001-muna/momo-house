import { NavLink } from "react-router-dom";
import { IoLogoFacebook } from "react-icons/io5";
import { FaTiktok } from "react-icons/fa6";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaUserCircle } from "react-icons/fa";
import { FaCartPlus } from "react-icons/fa";
import momo from "../../assets/momo.png";
import { useContext } from "react";
import { CartContext } from "../../contex/CartProvider";
function Header() {
  const { state } = useContext(CartContext);
  const { cartItems } = state;

  const totalItem = cartItems.reduce((acc, item) => {
    return acc + item.qty;
  }, 0);

  return (
    <nav className=" bg-white flex  justify-around p-5   items-center  ">
      <NavLink to="/" className="flex items-center  gap-x-3 ">
        <img className="w-[40px]" src={momo} />

        <h1 className="text-[#0C6967] font-bold text-2xl  ">momos</h1>
      </NavLink>
      <div className="space-x-8 flex items-center">
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/menu">Our Menu</NavLink>
        <NavLink to="/services">Our Services </NavLink>
        <NavLink to="/allergy">Allergy Advice </NavLink>
        <NavLink to="/cartPage" className="relative">
          <p className="absolute bottom-4 left-4 flex justify-center items-center text-sm bg-black rounded-full text-white w-6 h-6">
            {totalItem}
          </p>
          <FaCartPlus size={25} color="red" />
        </NavLink>
      </div>
      <div className="flex items-center   gap-x-7 ">
        <NavLink to="https://www.facebook.com/" target="_blank">
          <IoLogoFacebook size={20} />
        </NavLink>
        <NavLink to="https://www.tiktok.com/en/" target="_blank">
          <FaTiktok size={20} />
        </NavLink>
        <NavLink to="https://www.instagram.com/" target="_blank">
          <FaSquareInstagram size={20} />
        </NavLink>
        <NavLink
          to="/contact"
          className="bg-[#D95103]  py-2 px-5   rounded-3xl text-white   "
        >
          Contact
        </NavLink>
      </div>
      <div className="  group relative  ">
        <FaUserCircle size={35} color="green" />
        <div className=" group-hover:flex font-bold  gap-y-2 bg-gray-400 rounded-sm  flex-col p-5   z-50  absolute   hidden  ">
          <NavLink to="/profile" className="hover:underline">
            Profile
          </NavLink>
          <NavLink to="/register" className="hover:underline">
            Register
          </NavLink>
          <NavLink to="/login" className="hover:underline">
            Login
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Header;
