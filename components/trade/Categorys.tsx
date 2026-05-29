import React from 'react'
import img1 from "@/assets/spices.png"
import img3 from "@/assets/plantation_crops.png"
import img4 from "@/assets/natural_fibers.png"
import img5 from "@/assets/oil_seeds.png"
import img6 from "@/assets/coconut_and_palm.png"
import img7 from "@/assets/paddy_and_rice.png"
import img8 from "@/assets/pulses.png"
import img9 from "@/assets/nuts_and_dry_fruits.png"
import img10 from "@/assets/others.png"
import img11 from "@/assets/millets.png"
import Image from 'next/image'

const Categorys = () => {

    const category = [
        {
            id:1,
            name:"All",
            image:img1
        },
        {
            id:3,
            name:"Plantation Crops",
            image:img3
        },
        {
            id:4,
            name:"Natural Fibers",
            image:img4
        },
        {
            id:5,
            name:"Oil Seeds",
            image:img5
        },
        {
            id:6,
            name:"Coconut & Palm",
            image:img6
        },
        {
            id:7,
            name:"Paddy & Rice",
            image:img7
        },
        {
            id:8,
            name:"Pulses",
            image:img8
        },
        {
            id:9,
            name:"Nuts & Dry Fruits",
            image:img9
        },
        {
            id:10,
            name:"Others",
            image:img10
        },
        {
            id:11,
            name:"Millets",
            image:img11
        }
    ]

  return (
    <div>
        <h1 className='text-2xl font-bold mb-5 tracking-widest text-green-900'>Categorys</h1>
        <div className='grid grid-cols-3 md:grid-cols-5 md:gap-5'>
            {category.map((item)=>(  
                <div key={item.id} className='flex flex-col gap-2 items-center p-2'>
                    <Image width={50} height={50} className='rounded-full' src={item.image} alt={item.name} />
                    <p className='text-xs tracking-widest font-semibold text-center'>{item.name}</p>
                </div>
            ))}
        </div>
    </div>
  )
}

export default Categorys
