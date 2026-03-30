import { Star } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section >
    <div className="bg-gradient-to-b from-[#edf8ed] via-[#dcfadd] to-[#d1f8cd] rounded-2xl md:py-20 p-10 sm:px-20 ">

        <div className="flex flex-col md:flex-row">
      
      {/* left section */}
      <div>
        <div className="flex gap-4">
<span className="rounded-full p-2 md:p-4 bg-black">
    <Star size={28} className="text-[#f2f9f3]"/>
</span>
<span className="">
    <h2 className="md:text-2xl font-black"> 5.0 Rated</h2>
    <p className="font-semibold">Read Our <span className="font-black underline md:text-xl"> Success Stories </span> </p>
    </span>
        </div>
        <h1 className="text-8xl md:text-[12rem] font-bold mt-5">Reels</h1>
    <div className="border-y border-[#b9dab5] ">
        <h1 className="mt-5 text-[#191d17] text-sm md:text-xl ml-2 md:ml-4">Engage Viewers, Boost Sales, And Harness User 
        <br className="hidden md:block"/> Content With AI 30X Faster</h1>
        <Image src="/rate-img1.png" alt="hero image" width={500} height={500} className="mt-3 mb-3"/>
    </div>
<div className="mt-10 flex flex-col md:flex-row gap-3 items-center">
    <button className="bg-black text-[#ececec] px-6 py-4 rounded-full text-lg">Download - It's Free</button>
    <button className="bg-[#f2f9f2] border border-[#9daf9e] px-6 py-4 rounded-full text-lg ">Schedule a meeting</button>
</div>
    
      </div>

        {/* right section */}
        <div className="">
            <Image src="/hero-img.png" alt="hero image" width={800} height={500} className="mt-10 md:mt-0"/>
        </div>

</div>
</div>
{/* brand section */}
<div className="bg-[#f4fdf3] rounded-bottom-2xl md:py-20 p-10 sm:px-20 ">
    <Image src="/brand-img.png" alt="brand image" width={800} height={500} className="mx-auto"/>
</div>
    </section>
  );
}