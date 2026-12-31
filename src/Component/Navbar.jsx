import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
const Navbar = () => {
  const cart = useSelector((state) => state.cart);
  return (
    <nav className = "bg-slate-900">
      <div className="flex justify-between items-center mx-auto max-w-6xl h-20 ">
        <NavLink to="/">
          <img src={logo} alt="Ecomzy" className="h-14 object-contain" />
        </NavLink>
        <div className="flex items-center font-medium text-slate-100  space-x-6">
          <NavLink to="/">
            <p>Home</p>
          </NavLink>
          <NavLink to="/cart">
            <div className="relative">
              <FaShoppingCart className="text-2xl"/>
              {cart.length > 0 && <span className="absolute -top-1 -right-2 bg-green-600 text-xs flex justify-center items-center animate-bounce rounded-full text-white w-5 h-5">{cart.length}</span>}
            </div>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
