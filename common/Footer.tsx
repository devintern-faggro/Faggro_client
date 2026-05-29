"use client"
import React from 'react'
import Link from 'next/link'
import { FaLocationArrow, FaPhoneAlt, FaLinkedin, FaFacebook, FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import Image from 'next/image'
import paddy from "@/assets/paddy.png"
// import {motion} from "framer-motion"

const Footer = () => {
  return (
    <footer className="bg-[#287529] text-white relative overflow-x-hidden">
      <Image src={paddy} alt="footer" className=' w-[300px] h-[300px] opacity-40 absolute bottom-0 right-0 z-0' />
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-10 flex flex-col gap-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold tracking-wide">Faggro®</h3>

            <p className="text-sm text-green-100 leading-6">
              Faggro Agri Technologies Pvt Ltd focuses on building innovative
              agriculture technology solutions that empower farmers and agribusinesses.
            </p>

            <p className="text-sm text-green-100 flex items-start gap-2">
              <FaLocationArrow className="mt-1 text-white" />
              Horticultural College & Research Institute,
              Periyakulam, Tamil Nadu 625604
            </p>

            <p className="text-sm text-green-100 flex items-center gap-2">
              <FaPhoneAlt className="text-white" />
              044 - 690 87878
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>

            <ul className="flex flex-col gap-2 text-sm text-green-100">
              <li><Link href="/" className="hover:text-white transition">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
              <li><Link href="/assure" className="hover:text-white transition">Faggro Assure</Link></li>
              <li><Link href="/contact" className="hover:text-white transition">Contact</Link></li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-semibold">Our Services</h4>

            <ul className="flex flex-col gap-2 text-sm text-green-100">
              <li className="hover:text-white transition">Agri Marketplace</li>
              <li className="hover:text-white transition">Farm Analytics</li>
              <li className="hover:text-white transition">Quality Assurance</li>
              <li className="hover:text-white transition">Supply Chain Solutions</li>
            </ul>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-lg font-semibold">Newsletter</h4>

            <p className="text-sm text-green-100">
              Subscribe to get the latest updates.
            </p>

            <div className="flex text-white">
              <input
                type="email"
                placeholder="Enter email"
                className="px-3 py-2 w-full outline-none border-2 border-white"
              />
              <button className="px-4 bg-white text-green-700 font-medium hover:bg-gray-200 transition">
                Subscribe
              </button>
            </div>

            <div className="flex gap-4 text-xl mt-2">
              <Link href="#" className="hover:scale-110 transition"><FaLinkedin /></Link>
              <Link href="#" className="hover:scale-110 transition"><FaFacebook /></Link>
              <Link href="#" className="hover:scale-110 transition"><FaInstagram /></Link>
              <Link href="#" className="hover:scale-110 transition"><FaXTwitter /></Link>
            </div>
          </div>

        </div>

        <div className="border-t border-green-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-green-200">
          <p>© 2024 Faggro Agri Technologies Pvt Ltd</p>

          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition">Terms</Link>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer