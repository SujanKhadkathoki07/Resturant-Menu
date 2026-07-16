import { NavLink } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import Momo from "../assets/Momo.png";
import cart from "../Pages/Cart";
function NavBar() {
  return (
    <div className="  flex  justify-around mt-5 ">
      <div className=" ">
        <NavLink to="/" className="flex  items-center gap-x-5 ">
          <img src={Momo} alt="Momo-Image" className="h-10 " />
          <h1 className="text-green-900 font-bold ">Momo</h1>
        </NavLink>
      </div>
      <div className=" flex items-center gap-x-6  text-slate-400 ">
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/menu">Our Menu</NavLink>
        <NavLink to="/service">Our Services</NavLink>
        <NavLink to="/allergyAdviced">Allergy Advice </NavLink>
        <NavLink to="/cart" >Cart</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/signUp">Sign Up</NavLink>
        
      </div>
      <div className="  flex items-center gap-x-6">
        <NavLink to="https://www.facebook.com/" target="_">
          <FaFacebookF
            color="white"
            size={52}
            className="  p-1 bg-slate-200 rounded-full"
          />
        </NavLink>

        <NavLink to="https://www.tiktok.com/" target="_">
          <FaTiktok size={52} className=" p-1 bg-slate-200 rounded-full" />
        </NavLink>

        <NavLink to="https://www.instagram.com/" target="_">
          <FaInstagram size={52} className=" p-1 bg-slate-200 rounded-full" />
        </NavLink>

        <NavLink
          className="bg-orange-600 hover:bg-orange-400 w-32 rounded-3xl flex justify-center items-center h-12
          text-white"
          to="contact"
        >
          Contact Us
        </NavLink>
      </div>
    </div>
  );
}
export default NavBar;