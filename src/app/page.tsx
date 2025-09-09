import React from "react";
import { Container } from "../components/container";
import { Navbar } from "../components/navbar";
import { Hero } from "../components/hero";
import Image from "next/image";

export default function Home() {
    return (
        <div className="flex flex-col">
            <div className=" relative [background:radial-gradient(125%_100%_at_50%_0%,_#FFF_6.32%,_#E0F0FF_29.28%,_#E7EFFD_68.68%,_#FFF_100%)]">
                <div className="max-w-5xl mx-auto absolute inset-0 h-full w-full">
                    <div className="absolute inset-y-0 left-0 h-full w-px bg-gradient-to-b from-neutral-200 to-transparent"></div>
                    <div className="absolute inset-y-0 right-0 h-full w-px bg-gradient-to-b from-neutral-200 to-transparent"></div>
                </div>
                <Container>
                    <Navbar></Navbar>
                    <Hero></Hero>
                </Container>
                <div className="relative w-full">
                    <div className="h-px w-full inset-x-0 bg-neutral-200"></div>
                    <div className="max-w-5xl mx-auto p-4">
                        <Image src="/hero-image1.webp" 
                            alt="banner img" 
                            width={1000} 
                            height={1000} 
                            className="mx-auto rounded-2xl object-cover object-left-top border-neutral-200 shadow-md [mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]">
                        </Image>
                    </div>
                </div>
            </div>
        </div>
        
    );
}