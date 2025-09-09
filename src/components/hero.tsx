"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  const [timePlus10, setTimePlus10] = useState("");

  useEffect(() => {
    const currTime = new Date();
    currTime.setMinutes(currTime.getMinutes() + 10);
    const hrs = currTime.getHours();
    const mins = currTime.getMinutes();
    const ampm = hrs < 12 ? "am" : "pm";
    const updatedHours = hrs % 12 || 12;
    const updatedMinutes = mins.toString().padStart(2,"0");
    setTimePlus10(`${updatedHours}:${updatedMinutes}${ampm}`);
  },[])
  return (
    <div className='flex flex-col items-center w-full px-4 py-2 my-20'>
        <Link  href="#" className='flex items-center gap-x-1.5 px-[11px] rounded-full py-[3px] border-black/[0.03] bg-[rgba(30,31,37,0.04)] hover:not-active:bg-[rgba(30,31,37,0.08)] font-medium text-xs transition-background duration-200 ease-in-out cursor-pointer'>
            How to work with lawyers <ArrowRight className='w-3 h-3 text-neutral-500'></ArrowRight>
        </Link>
        <h1 className='text-center font-medium mt-10 text-6xl tracking-tight '>
          Magically simplify <br /> accounting and taxes
        </h1>
        <p className='mt-4 text-center text-lg text-neutral-700 mx-auto max-w-2xl'>
          Automated bookkeeping, effortless tax filing, real‑time insights. <br /> Set up in 10 mins. Back to building by {timePlus10}.
        </p>
        <div className='flex items-center gap-x-1.5 mt-6'>
          <button className='px-4 py-2 bg-[#2579F4] hover:bg-[#2262C7] text-white text-sm font-bold rounded-lg shadow-lg text-shadow-md cursor-pointer'>
            Get Started
          </button>
          <button className='flex items-center gap-2 pl-3.5 pr-2 py-2 font-medium text-sm text-black rounded-lg cursor-pointer border-black/[0.03] bg-[rgba(30,31,37,0.04)] hover:not-active:bg-[rgba(30,31,37,0.08)] transition-background duration-200 ease-in-out cursor-pointer'>
            Pricing <ArrowRight className='w-3 h-3 text-neutral-500'></ArrowRight>
          </button>
        </div>
        <p className='mt-6 text-center text-neutral-400 text-sm'>
            Currently for US-based Delaware C-Corps.
        </p>
    </div>
  )
}

