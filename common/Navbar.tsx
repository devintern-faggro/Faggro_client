"use client"
import { Menu, Phone, ShoppingBag, X, User, CloudSun } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'


const Navbar = () => {

  const [open, setOpen] = useState(false)

  return (
    <div className='sticky top-0 z-50'>
      <nav className='flex justify-between items-center px-10 py-4 bg-white shadow-lg'>
        
        <Link href={'/'}>
          <Image src={'/logo.png'} alt='logo' width={100} height={100}/>
        </Link>

        <div className='hidden md:block'>
          <ul className='flex gap-10'>
            <Link href='/'><li className='text-gray-600 hover:text-black transition-all duration-300 cursor-pointer'>Home</li></Link>
            <Link href='/about'><li className='text-gray-600 hover:text-black transition-all duration-300 cursor-pointer'>About</li></Link>
            <Link href='/assure'><li className='text-gray-600 hover:text-black transition-all duration-300 cursor-pointer'>Assure</li></Link>
            <Link href='/trade'><li className='text-gray-600 hover:text-black transition-all duration-300 cursor-pointer'>Trade</li></Link>
            <Link href='/wind'><li className='text-gray-600 hover:text-black transition-all duration-300 cursor-pointer'>Weather</li></Link>
            <Link href='/contact'><li className='text-gray-600 hover:text-black transition-all duration-300 cursor-pointer'>Phone</li></Link>
            <Link href='/cart'><li className='text-gray-600 hover:text-black transition-all duration-300 cursor-pointer'>Cart</li></Link>
            <Link href='/profile'><li className='text-gray-600 hover:text-black transition-all duration-300 cursor-pointer'>Profile</li></Link>
          </ul>
        </div>

        <div className='md:hidden'>
          <Menu className='cursor-pointer' onClick={() => setOpen(true)} />
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-all duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      />

      <div
        className={`fixed top-0 right-0 h-full w-[260px] bg-white shadow-2xl p-6 transform transition-all duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)]
        ${open ? "translate-x-0 opacity-100 scale-100" : "translate-x-full opacity-0 scale-95"}`}
      >
        <div className='flex justify-end mb-6'>
          <X className='cursor-pointer' onClick={() => setOpen(false)} />
        </div>

        <ul className='flex flex-col gap-6'>
          <Link onClick={() => setOpen(false)} href='/'><li className='text-gray-700 hover:text-green-600 transition-all duration-300 text-lg font-medium cursor-pointer'>Home</li></Link>
          <Link onClick={() => setOpen(false)} href='/about'><li className='text-gray-700 hover:text-green-600 transition-all duration-300 text-lg font-medium cursor-pointer'>About</li></Link>
          <Link onClick={() => setOpen(false)} href='/assure'><li className='text-gray-700 hover:text-green-600 transition-all duration-300 text-lg font-medium cursor-pointer'>Assure</li></Link>
          <Link onClick={() => setOpen(false)} href='/trade'><li className='text-gray-700 hover:text-green-600 transition-all duration-300 text-lg font-medium cursor-pointer'>Trade</li></Link>
          <Link onClick={() => setOpen(false)} href='/contact'><li className='text-gray-700 hover:text-green-600 transition-all duration-300 text-lg font-medium cursor-pointer flex items-center gap-2'><Phone/> Contact</li></Link>
          <Link onClick={() => setOpen(false)} href='/cart'><li className='text-gray-700 hover:text-green-600 transition-all duration-300 text-lg font-medium cursor-pointer flex items-center gap-2'><ShoppingBag/> Cart</li></Link>
           <Link onClick={() => setOpen(false)} href='/profile'><li className='text-gray-700 hover:text-green-600 transition-all duration-300 text-lg font-medium cursor-pointer flex items-center gap-2'><User/> Profile</li></Link>
        </ul>
      </div>
    </div>
  )
}

export default Navbar