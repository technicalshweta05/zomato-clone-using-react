import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";

const Error404 = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f8f8] px-4">
      <div className="text-center max-w-[600px]">
        
        {/* Zomato Logo */}
        <Link
          to="/"
          className="text-[42px] font-bold italic text-[#e23744] tracking-[-2px]"
        >
          zomato
        </Link>

        {/* 404 Number */}
        <h1 className="text-[120px] md:text-[160px] font-bold text-[#e23744] leading-none mt-[30px]">
          404
        </h1>

        {/* Message */}
        <h2 className="text-[30px] md:text-[36px] font-semibold text-[#1c1c1c] mt-[10px]">
          Oops! Page not found.
        </h2>

        <p className="text-[17px] text-[#696969] mt-[15px] leading-[28px]">
          The page you are looking for might have been moved,
          deleted, or never existed.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-[10px] bg-[#e23744] text-white px-[28px] py-[14px] rounded-[8px] text-[16px] font-medium mt-[30px] hover:bg-[#cb202d] transition-all"
        >
          <FaHome />
          Back to Home
        </Link>

      </div>
    </div>
  );
};

export default Error404;