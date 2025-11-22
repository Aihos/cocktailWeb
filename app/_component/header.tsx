"use client"
import Link from "next/link";
import { useState } from "react";


export default function Header (){
    const [active, IsActive] = useState()
    //handleClick pour switch le bg...

    return(
        <div className="fixed h-10 top-8 left-1/2 -translate-x-1/2">
            <nav className="grid grid-cols-2 gap-3 items-center">
                <ul className="w-full bg-gray-950 grid grid-cols-2 gap-2 p-1 items-center rounded-[20px]">
                    <li className="bg-[#ABCEDF] px-6 py-3 rounded-2xl text-center">Home</li>
                    <li className="bg-none text-[#CCCCCC] text-center">Liste</li>
                </ul>
                <Link className="bg-gray-950 rounded-full w-14 h-14 flex items-center justify-center" href={"/panier"}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 text-white">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                    </svg>
                </Link>
            </nav>
        </div>
    )
}