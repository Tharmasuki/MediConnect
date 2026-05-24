import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        {/*-------Left Section--------*/}
        <div>
          <img className="mb-5 w-40" src={assets.logo_medi} alt="" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            Easily find and book appointments with trusted doctors near you.
            We’re here to make healthcare simple, accessible, and convenient for
            you and your family.
          </p>
        </div>
        {/*-------Center Section--------*/}
        <div>
          <p className="text-xl font-medium mb-5">Company</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Contact us</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        {/*-------Right Section--------*/}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+94763312630</li>
            <li>mediconnect@gmail.com</li>
          </ul>
        </div>
      </div>
      <div>
        {/*----------Copyright Text----------*/}
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright 2025@ MEDICONNECT - All Right Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
