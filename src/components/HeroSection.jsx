// import React from 'react'
// import { assets } from '../assets/assets.js'
// import { ArrowRight, CalendarIcon, ClockIcon } from 'lucide-react'
// import backgroundImage from '../assets/backgroundImage.png'

// const HeroSection = () => {
//     console.log(assets);
//   return (
//     <div className='flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 bg-[url("backgroundImage.png")] bg-cover h-screen' >
//         <img src={assets.marvelLogo} className='max-h-11 lg:h-11 mt-20' />
//         <h1 className='text-5xl md:text-[70px] md:leading-18 font-semibold max-w-110'>Guardians <br/> of the Galaxy</h1>


//         <div className='flex items-center gap-4 text-gray-300'>
//         <span>Action | Adventure | Sci-Fi</span>
//         <div className='flex items-center gap-1'>
//             <CalendarIcon className='w-4.5 h-4.5' />2025
//         </div>
//         <div className='flex items-center gap-1'>
//             <ClockIcon className='w-4.5 h-4.5' />2h 8m
//         </div>

//         </div>
//         <p className='max-w-md text-gray-300 '>In a post-apocalyptic world where cities ride on wheels and consume each other to survive, two people meed in London and try to stop a conspiracy.</p>
//         <button className='flex items-center gap-1 px-6 py-3 text-sm bg-primary hover:bg-primary-dull transition- rounded-full font-medium cursor-pointer '>Explore Movies  <ArrowRight className='w-5 h-5' /></button>
       
//     </div>
//   )
// }

// export default HeroSection

import React from 'react'
import { assets } from '../assets/assets.js'
import { ArrowRight, CalendarIcon, ClockIcon } from 'lucide-react'
import backgroundImage from '../assets/backgroundImage.png'
import {useNavigate} from 'react-router-dom'

const HeroSection = () => {

  const navigate = useNavigate();
  return (
    <div
      className='relative flex flex-col justify-center px-6 md:px-16 lg:px-36 h-screen bg-cover bg-center text-white overflow-hidden'
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      {/* Dark Gradient Overlay */}
      <div className='absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent'></div>

      {/* Content */}
      <div className='relative z-10 flex flex-col items-start gap-5 mt-24 animate-fadeIn'>
        {/* Logo */}
        <img
          src={assets.marvelLogo}
          alt='Marvel Logo'
          className='h-10 md:h-12 opacity-90 hover:opacity-100 transition duration-300'
        />

        {/* Title */}
        <h1 className='text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-lg tracking-tight'>
          Guardians <br /> of the Galaxy
        </h1>

        {/* Meta Info */}
        <div className='flex flex-wrap items-center gap-4 text-gray-300 text-sm md:text-base'>
          <span className='uppercase tracking-wider'>Action | Adventure | Sci-Fi</span>

          <div className='flex items-center gap-1'>
            <CalendarIcon className='w-4 h-4 text-primary' />
            <span>2025</span>
          </div>

          <div className='flex items-center gap-1'>
            <ClockIcon className='w-4 h-4 text-primary' />
            <span>2h 8m</span>
          </div>
        </div>

        {/* Description */}
        <p className='max-w-lg text-gray-300 text-sm md:text-base leading-relaxed'>
          In a post-apocalyptic world where cities ride on wheels and consume each other to
          survive, two people meet in London and try to stop a dangerous conspiracy.
        </p>

        {/* Button */}
        <button onClick={() => navigate('/movies')}  className='flex items-center gap-2 mt-2 px-7 py-3 bg-gradient-to-r from-red-600 to-pink-500 hover:from-red-700 hover:to-pink-600 transition-all rounded-full font-semibold shadow-lg hover:shadow-xl'>
          Explore Movies <ArrowRight className='w-5 h-5' />
        </button>
      </div>
    </div>
  )
}

export default HeroSection
