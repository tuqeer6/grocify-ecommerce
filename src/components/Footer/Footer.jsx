import React from "react";
import { MdKeyboardArrowRight } from "react-icons/md";


const Footer = () => {
  return (
    <section>
      <div className=" px-6 md:px-20 py-20 flex flex-wrap gap-y-10 justify-between space-x-10 bg-zinc-200">
        {/* ist col */}

        <div>
          {/* LOGO */}
          <a href="#" className="text-3xl font-bold ">
            Gr<span className="text-orange-500">O</span>cify
          </a>

          <p className="py-5 text-zinc-500">
            Bred for a high content of benefical substance <br /> Our all
            products are fresh and healthy
          </p>

          <span className="text-zinc-500">2026 © All right reserved </span>
        </div>

        {/* 2nd col */}

        <div className="space-y-5 flex flex-col">
          <h1 className="text-xl font-bold"> Company</h1>
          <span className="text-zinc-500">About</span>
          <span className="text-zinc-500">FAQ's</span>
        </div>

        {/* 3rd col */}
        <div className="space-y-5 flex flex-col">
          <h1 className="text-xl font-bold"> Support</h1>
          <span className="text-zinc-500">Support center</span>
          <span className="text-zinc-500">Contact US</span>
          <span className="text-zinc-500">feedback</span>
        </div>
        {/* 4th col */}
        <div className="space-y-5 flex flex-col">
          <h1 className="text-xl font-bold"> Stay Connected</h1>
          <p>
            Question or feedback? <br />
            we are love to hear from you
          </p>

         <div className="flex bg-white rounded-xl">
             <input type="text" placeholder="Email Address " 
             className="border-none outline-none px-2 py-3" />
            <button>
                <MdKeyboardArrowRight className="w-12 h-12 bg-orange-500 rounded-xl"/>
            </button>
         </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
