import React from 'react'
import img1 from "@/assets/Hosur.webp"
import img2 from "@/assets/Madurai.webp"
import img3 from "@/assets/Thanjavur.webp"
import img4 from "@/assets/Coimbatore.webp"
import img5 from "@/assets/Theni.webp"
import img6 from "@/assets/Tirunelveli.webp"
import img7 from "@/assets/Trichy.webp"
import img8 from "@/assets/Chennai.webp"
import img9 from "@/assets/Madurai.webp"
import Image from 'next/image'
import grass from "@/assets/grass.png"

const WeServe = () => {

    const city = [img1,img2,img3,img4,img5,img6,img7,img8,img9] 

  return (
    <div className='p-10'>
        <h1 className='text-3xl text-center uppercase font-semibold text-green-800 mb-5'>WE SERVE</h1>
        <div className='grid grid-cols-2 md:grid-cols-3 gap-5'>
            {
                city.map((city,i)=>{
                    return(
                        <div key={i} className='shadow bg-green-50 rounded-xl relative'>
                            <Image src={city} alt='img' width={100} height={80} className='mx-auto relative z-20'/>
                            <Image  src={grass} alt='img' width={300} height={300} className='w-full rounded-b-xl absolute bottom-0'/>
                        </div>
                    )
                })
            }
        </div>
    </div>
  )
}

export default WeServe