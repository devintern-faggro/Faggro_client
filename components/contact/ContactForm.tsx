import Image from 'next/image'
import React from 'react'

const ContactForm = () => {
  return (
    <div className='p-10 bg-green-900 rounded-2xl'>
        <div className='flex flex-col gap-4 text-white'>
            <div className='flex flex-col gap-4'>
                <h1 className='text-2xl font-bold'>Get In Touch With Rice Crops</h1>
                <p className='text-sm'>Have a question, suggestion, or just want to say hello? We love to hear from you. Whether you a customer, a partner, or a fellow nature lover feel free to reach out. Our team is always here to help.</p>
            </div>
                <form action="" className='flex flex-col gap-6'>
                    <div className='grid grid-cols-2 gap-6'>
                        <input type="text" placeholder='Name' className='border border-green-100 outline-none rounded-md p-2'/>
                        <input type="email" placeholder='Email' className='border border-green-100 outline-none rounded-md p-2'/>
                        <input type="text" placeholder='Phone number' className='border border-green-100 outline-none rounded-md p-2'/>
                        <input type="text" placeholder='Subject' className='border border-green-100 outline-none rounded-md p-2'/>
                    </div>
                    <textarea placeholder='Message' className='border border-green-100 outline-none rounded-md p-2'></textarea>
                    <div className='flex flex-col md:flex-row justify-between'>
                        <p className='md:text-xl flex items-center gap-2 font-semibold mb-5 md:mb-0'><Image src={"/rice-plant-2.png"} width={60} height={60} alt='Purity In Every Grain'/>Purity In Every Grain</p>
                        <button type='submit' className='bg-green-100 w-40 text-green-900 rounded-md p-2'>Send</button>
                    </div>
                </form>
        </div>
    </div>
  )
}

export default ContactForm