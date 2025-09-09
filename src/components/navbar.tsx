import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export const Navbar = () => {
    const links = [
        {
            href: '/founders',
            title: 'Founders'
        },
        {
            href: '/guide',
            title: 'Guide'
        },
        {
            href: '/pricing',
            title: 'Pricing'
        },
        {
            href: '/login',
            title: 'Login'
        }
    ]
  return (
    <div className='flex items-center justify-between'>
        <Link href='/'>
            <Image draggable={false} src='/finta-logo.svg' alt='logo' width={70} height={70}></Image>
        </Link>
        <div className='flex items-center gap-6'>
        {
            links.map((link, index) => (
                <Link href={link.href} key={index} className='text-neutral-900 hover:text-neutral-500 transition duration-200 text-sm font-medium'>
                    {link.title}
                </Link>
            ))
        }
        <button className='px-4 py-2 bg-[#2579F4] hover:bg-[#2262C7] text-white text-sm font-bold rounded-lg shadow-lg text-shadow-md cursor-pointer'>
            Get Started
        </button>
        </div>
    </div>
  )
}


