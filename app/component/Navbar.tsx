"use client";

import { MenuIcon, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="">
      <nav className="py-10 sm:py-16 px-10 sm:px-20 flex justify-between items-center ">
        {/* logo & title */}
<div className="flex items-center gap-1 ">
    <Image src="/logo.png" alt="logo" width={40} height={40}  />
    <h1 className="md:text-lg text-accent font-bold ">/Sales@reelers.io</h1>
</div>

{/* navgation links */}

<ul className=" gap-6 text-md hidden md:flex  font-medium">
   <li >Product</li>
   <li >Solution</li>
  <li >Pricing</li>
  <li >Developers</li>


</ul>

{/* cta buttons */}
<div className="flex items-center gap-10 ">
  <button className="text-[#270d3b] font-bold hidden sm:block text-xl">
    Log in
  </button>
  <button className="bg-[#270d3b] hidden text-[#dbdbdb] sm:block shadow-xl px-6  py-4  text-base rounded-full hover:bg-[#6b21a8]/90 transition">
   Get it now - <span className="text-[#8a8a8a] ">It's Free</span> 
  </button>
</div>
        {/* mobile menu button  */}
            <button className="sm:hidden text-[#000000]"  onClick={() => setIsOpen(true)}>
                <MenuIcon size={32}/>
            </button>
      </nav>
      {/* mobile menu  */}

              {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 flex">
          <div className="w-48 bg-[#f7f7f7] shadow-xl p-6 space-y-6 relative">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-[#000000]"
              onClick={() => setIsOpen(false)}
            >
              <X size={28} />
            </button>

            {/* Sidebar Links */}
            <ul className="flex flex-col block md:hidden text-sm text-[#3f3a3a] space-y-4 mt-12 ">
             <li >Product</li>
   <li >Solution</li>
  <li >Pricing</li>
  <li >Developers</li>
  

            <li> Log in</li>
            <li >Get it now -<span className="text-[#8a8a8a] ">It's Free</span> </li>
            </ul>
          </div>

          {/* Click outside closes sidebar */}
          <div
            className="flex-1"
            onClick={() => setIsOpen(false)}
          ></div>
        </div>
        )}
    </header>
  );
}