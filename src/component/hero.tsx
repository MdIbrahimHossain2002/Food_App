import React from 'react';
import Nabvar from './Nabvar';

const Hero = () => {
  return (
    <div className="relative min-h-screen">
      <img 
        className="lg:w-[540px] xl:w-[640px] h-auto absolute top-0 right-0 -z-10" 
        src="/hero.png" 
        alt="Hero Image" 
      />
      <Nabvar />
      <div className=' container h-[calc(100vh-120px)] grid items-center'>
        <div className='space-y-4 bg-[#ffffff98] w-fit p-4'>
          <p className='uppercase font-medium'>Wide option of choice </p>
          <h2 className='text-4xl sm:text-6xl font-bolt'>
            Delicious <span className='text-red-600'>Food</span>
          </h2>
          <p className='text-gray-700 text-[14px] sm:text-[16px]'>
            Delicious Food color, aroma and test <br />
            What are you waiting for?
          </p>
        <button className='bg-red-700 text-white px-6 py-4 rounded-3xl text-[14px] sm:text-[14px]'> View More</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
