import React from 'react'
import { AiOutlineMenu } from "react-icons/ai";


const Nabvar = () => {
  return (
    <div className='container pt-6'>
        <div className='flex  justify-between  items-center'>
        <img src="/logo.png" className='width-[50] height-[50]' alt="" />
        <ul className='md:flex hidden gap-8 items-center font-semibold text-[14px]'>
            <li>Home</li>
            <li>About</li>
            <li>Food</li>
            <li>Dish</li>
            <li>Contract</li> 
            <button className='text-white bg-red-500 px-3 py-2 rounded-2xl'>SingUp </button>           
        </ul>


        <AiOutlineMenu className="md:hidden text-accent" size={30} />
        </div>
    </div>
  )
}

export default Nabvar