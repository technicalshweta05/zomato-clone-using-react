// src/components/common/Header.jsx

import { FaMapMarkerAlt, FaSearch } from "react-icons/fa";
import { IoChevronDown } from "react-icons/io5";

export default function Header() {
  return (
    <header className="w-full border-b border-[#e8e8e8] bg-[#f7f7f7]">
      <div className="container mx-auto max-w-[1200px] px-4">
        <div className="flex h-[90px] items-center gap-[32px]">
          
          {/* Logo */}
          <div className="shrink-0">
            <img
              src="https://b.zmtcdn.com/web_assets/b40b97e677bc7b2ca77c58c61db266fe1603954218.png"
              alt="Zomato"
              className="w-[160px] object-contain"
            />
          </div>

          {/* Location + Search */}
          <div className="flex h-[68px] max-w-[880px] flex-1 items-center rounded-[10px] border border-[#ddd] bg-white shadow-[0_1px_8px_rgba(0,0,0,0.08)]">
            
            {/* Location */}
            <div className="flex h-full items-center gap-[12px] px-[16px]">
              <FaMapMarkerAlt className="text-[20px] text-[#ef4f5f]" />

              <span className="text-[18px] text-[#696969]">
                Mumbai
              </span>

              <IoChevronDown className="ml-[18px] text-[18px] text-[#696969]" />
            </div>

            {/* Divider */}
            <div className="h-[28px] w-[1px] bg-[#d6d6d6]" />

            {/* Search */}
            <div className="flex flex-1 items-center gap-[14px] px-[20px]">
              <FaSearch className="text-[20px] text-[#828282]" />

              <input
                type="text"
                placeholder="Search for restaurant, cuisine or a dish"
                className="w-full border-none bg-transparent text-[18px] text-[#363636] outline-none placeholder:text-[#828282]"
              />
            </div>
          </div>

          {/* Login / Signup */}
          <div className="ml-auto flex items-center gap-[38px] whitespace-nowrap">
            <button className="text-[18px] text-[#696969] transition hover:text-[#1c1c1c]">
              Log in
            </button>

            <button className="text-[18px] text-[#696969] transition hover:text-[#1c1c1c]">
              Sign up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}