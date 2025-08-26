import React from 'react'

const CardTop = () => {
  return (
      <div className='flex justify-between items-center bg-red rounded-[1.25rem] px-[2rem] py-[1.5625rem] mb-[1.5rem]'>
          <div className='flex flex-col gap-[.5rem]'>
              <p className='text-white'>My balance</p>
              <p className='text-card-white font-bold text-[2rem]'>$921.48</p>
          </div>
          <img src="./Group 3.svg" alt="" />
      </div>
  )
}

export default CardTop