import React from "react";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaDribbbleSquare } from "react-icons/fa";
const Footer = () => {
  return (
    <div className="bg-black  w-full">
      <div className="max-w-[1240px] mx-auto flex flex-col md:flex-row justify-between gap-5 text-white p-5">
        <div className="w-92px md:w-[30%]">
          <h1 className="text-green-400 font-bold text-2xl my-4">DATALY.</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum atque,
            repellendus ipsum rerum laudantium quam earum sint voluptates
            ducimus culpa.
          </p>
          <div className="flex space-x-10 py-6">
            <FaSquareFacebook size={24} />
            <FaInstagramSquare size={24} />
            <FaTwitterSquare size={24} />
            <FaGithub size={24} />
            <FaDribbbleSquare size={24}/>
          </div>
        </div>
        <div className="flex justify-between gap-3 md:w-[65%] text-sm">
          <div className="flex flex-col gap-4">
            <p className="text-gray-400 mt-4">Solutions</p>
            <p>Analytics</p>
            <p>Marketing</p>
            <p>Commerce</p>
            <p>Insights</p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-gray-400 mt-4">Support</p>
            <p>Pricing</p>
            <p>Documentation</p>
            <p>Guides</p>
            <p>API Status</p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-gray-400 mt-4">Company</p>
            <p>About</p>
            <p>Blog</p>
            <p>Jobs</p>
            <p>Press</p>
            <p>Careers</p>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-gray-400 mt-4">Legal</p>
            <p>Claim</p>
            <p>Policy</p>
            <p>Terms</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
