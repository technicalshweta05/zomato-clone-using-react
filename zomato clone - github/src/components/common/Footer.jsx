import {
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
  FaFacebookF,
  FaGlobe,
} from "react-icons/fa6";
import { FiChevronDown } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-[#f8f8f8] pt-[28px] pb-[18px]">
      <div className="container mx-auto max-w-[1200px] px-4">
        {/* Top Section */}
        <div className="flex items-center justify-between">
          {/* Zomato Logo  */}
          <img
            src="https://b.zmtcdn.com/web_assets/b40b97e677bc7b2ca77c58c61db266fe1603954218.png?fit=around|198:42&crop=198:42;*,*"
            alt="Zomato"
            className="h-[48px] w-auto object-contain"
          />

          {/* Country and Language */}
          <div className="flex items-center gap-[22px]">
            <button className="flex items-center gap-[10px] rounded-[8px] border border-[#b5b5b5] bg-white px-[12px] py-[10px]">
              <span className="text-[24px]">🇮🇳</span>

              <span className="text-[23px] text-[#1c1c1c]">
                India
              </span>

              <FiChevronDown className="text-[18px]" />
            </button>

            <button className="flex items-center gap-[10px] rounded-[8px] border border-[#b5b5b5] bg-white px-[12px] py-[10px]">
              <FaGlobe className="text-[22px] text-[#1c1c1c]" />

              <span className="text-[23px] text-[#1c1c1c]">
                English
              </span>

              <FiChevronDown className="text-[18px]" />
            </button>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-[45px] grid grid-cols-1 gap-[40px] sm:grid-cols-2 lg:grid-cols-[1.2fr_1.3fr_1.6fr_1fr_1.2fr]">
          {/* About Zomato */}
          <div>
            <h3 className="text-[19px] font-medium tracking-[2px] text-[#1c1c1c]">
              ABOUT ZOMATO
            </h3>

            <div className="mt-[14px] flex flex-col gap-[9px]">
              <a href="#" className="text-[18px] text-[#696969]">
                Who We Are
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Blog
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Work With Us
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Investor Relations
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Report Fraud
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Press Kit
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Contact Us
              </a>
            </div>
          </div>

          {/* Zomaverse */}
          <div>
            <h3 className="text-[19px] font-medium tracking-[2px] text-[#1c1c1c]">
              ZOMAVERSE
            </h3>

            <div className="mt-[14px] flex flex-col gap-[9px]">
              <a href="#" className="text-[18px] text-[#696969]">
                Zomato
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Blinkit
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                District
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Feeding India
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Hyperpure
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Zomato Live
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Zomaland
              </a>
              <a href="#" className="text-[18px] text-[#696969]">
                Weather Union
              </a>
            </div>
          </div>

          {/* For Restaurants */}
          <div>
            <h3 className="text-[19px] font-medium tracking-[2px] text-[#1c1c1c]">
              FOR RESTAURANTS
            </h3>

            <div className="mt-[14px] flex flex-col gap-[9px]">
              <a href="#" className="text-[18px] text-[#696969]">
                Partner With Us
              </a>

              <a href="#" className="text-[18px] text-[#696969]">
                Apps For You
              </a>
            </div>
          </div>

          {/* Learn More */}
          <div>
            <h3 className="text-[19px] font-medium tracking-[2px] text-[#1c1c1c]">
              LEARN MORE
            </h3>

            <div className="mt-[14px] flex flex-col gap-[9px]">
              <a href="#" className="text-[18px] text-[#696969]">
                Privacy
              </a>

              <a href="#" className="text-[18px] text-[#696969]">
                Security
              </a>

              <a href="#" className="text-[18px] text-[#696969]">
                Terms
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-[19px] font-medium tracking-[2px] text-[#1c1c1c]">
              SOCIAL LINKS
            </h3>

            <div className="mt-[16px] flex items-center gap-[10px]">
              <a
                href="#"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#1c1c1c] text-[16px] text-white"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#1c1c1c] text-[15px] text-white"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#1c1c1c] text-[14px] text-white"
              >
                <FaXTwitter />
              </a>

              <a
                href="#"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#1c1c1c] text-[15px] text-white"
              >
                <FaYoutube />
              </a>

              <a
                href="#"
                className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#1c1c1c] text-[14px] text-white"
              >
                <FaFacebookF />
              </a>
            </div>

            {/* App Store  */}
            <a href="#" className="mt-[25px] block">
              <img
                src="https://b.zmtcdn.com/data/webuikit/9f0c85a5e33adb783fa0aef667075f9e1556003622.png"
                alt="Download on the App Store"
                className="h-[50px] w-[172px] object-contain"
              />
            </a>

            {/* Google Play */}
            <a href="#" className="mt-[14px] block">
              <img
                src="https://b.zmtcdn.com/data/webuikit/23e930757c3df49840c482a8638bf5c31556001144.png"
                alt="Get it on Google Play"
                className="h-[50px] w-[172px] object-contain"
              />
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-[70px] border-t border-[#cfcfcf] pt-[28px]">
          <p className="text-[16px] leading-[22px] text-[#696969]">
            By continuing past this page, you agree to our Terms of Service,
            Cookie Policy, Privacy Policy and Content Policies. All trademarks
            are properties of their respective owners. 2008-2026 © Zomato™ Ltd.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}