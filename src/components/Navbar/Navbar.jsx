import { useEffect, useState } from "react";
import { BiX } from "react-icons/bi";
import { GoHeartFill } from "react-icons/go";
import { HiShoppingBag } from "react-icons/hi";
import { IoSearch } from "react-icons/io5";
import { TbMenu2 } from "react-icons/tb";

const Navbar = () => {
  const [mobileMenu, setmobileMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

useEffect(()=>{
const handleScroll=()=>{
  setIsScrolled(window.scrollY >10 )
}

window.addEventListener('scroll', handleScroll)
return window.removeEventListener('scroll', handleScroll)
},[])
 
  return (
    <header className= {`bg-white fixed top-0 right-0 left-0 z-50 ${isScrolled ? 'shadow-lg ' : ""}`}>
      <nav className="max-w-350 mx-auto h-[12vh] md:h-[14vh] flex justify-between items-center px-10">
        {/* LOGO */}
        <a href="#" className="text-3xl font-bold">
          Gr<span className="text-orange-500">O</span>cify
        </a>

        {/* Desktop Menu  */}

        <ul className="items-center gap-x-15 hidden md:flex">
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-orange-500 "
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              About Us
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              Process
            </a>
          </li>
          <li>
            <a
              href="#"
              className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
            >
              Contact US
            </a>
          </li>
        </ul>

        {/* Nav Action */}

        <div className="flex items-center gap-x-5">
          {/* input field */}
          <div className="md:flex hidden p-1 border-2 border-orange-500 rounded-full">
            <input
              type="text"
              name="text"
              id="text"
              placeholder="search"
              autoComplete="off"
              className="flex-1 h-[5vh] px-3 focus:outline-none"
            />
            <button className="bg-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl">
              <IoSearch />
            </button>
          </div>
          <a href="#" className="text-zinc-800 text-2xl">
            <GoHeartFill />
          </a>
          <a href="#" className="text-zinc-800 text-2xl">
            <HiShoppingBag />
          </a>
          {/* Hamburger */}
          <a
            onClick={() => {
              return setmobileMenu((prev) => !prev);
            }}
            href="#"
            className="md:hidden text-zinc-800 text-2xl"
          >
            {mobileMenu ? (
              <BiX className=" text-zinc-800  w-7 h-7 sm:w-8 sm:h-8" />
            ) : (
              <TbMenu2 className=" text-zinc-800 text-2xl" />
            )}
          </a>
        </div>

        {/* Mobile Menu */}
        {/* {mobileMenu && ( */}
          <ul className={`flex items-center 
              bg-orange-500/15 
              backdrop-blur-xl 
              rounded-2xl 
              p-10 
              justify-center 
              gap-x-15 
              gap-y-15  
              md:hidden 
              flex-col 
              absolute 
              top-30 
              left-1/2 
              transform -translate-x-1/2
              transition-all duration-500 ease-out
              ${mobileMenu 
                ? "opacity-100 translate-y-0 scale-100" 
                : "opacity-0 -translate-y-5 scale-95 pointer-events-none"
              }`}>
            <li>
              <a
              onClick={()=>{
                return setmobileMenu(false)
              }}
                href="#"
                className="font-semibold tracking-wider text-orange-500 "
              >
                Home
              </a>
            </li>
            <li>
              <a
               onClick={()=>{
                return setmobileMenu(false)
              }}
                href="#"
                className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
              >
                About Us
              </a>
            </li>
            <li>
              <a
               onClick={()=>{
                return setmobileMenu(false)
              }}
                href="#"
                className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
              >
                Process
              </a>
            </li>
            <li>
              <a
               onClick={()=>{
                return setmobileMenu(false)
              }}
                href="#"
                className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
              >
                Contact US
              </a>
            </li>
            <li className="flex md:hidden p-1 border-2 border-orange-500 rounded-full">
              <input
                type="text"
                name="text"
                id="text"
                placeholder="search"
                autoComplete="off"
                className="flex-1 h-[5vh] px-3 focus:outline-none"
              />
              <button
               onClick={()=>{
                return setmobileMenu(false)
              }}
               className="bg-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl">
                <IoSearch />
              </button>
            </li>
          </ul>
        {/* )} */}
      </nav>
    </header>
  );
};

export default Navbar;
