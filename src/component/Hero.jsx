import React, { useState } from 'react'
import Button from './Button';

function Hero() {
  const[showText,setShowText]=useState(false)
    return (
      <>
      <header className='mt-[60px] m-auto w-full  text-center bg-linear-to-r from-cyan-500 to-red-100 h-screen flex flex-col justify-center items-center '>
          <div className="container w-full">
            <h1 className='text-white pt-[50px] text-[50px]  font-extrabold font-mono mb-[30px] '>Hello in my react users </h1>
            <p className='text-[17px] text-gray-600 w-3xl text-center mx-auto font-mono mb-[25px] max-w-fit' >Lorem ipsum dolor sit, amet consectetur adipisicing elit. Distinctio laudantium nam unde? Soluta esse laboriosam consectetur eos eveniet excepturi? Repellat placeat dolorum ipsa amet voluptatem, quis laudantium id deserunt consequatur?</p>
                 <Button btnName={"More...."} handleclick={()=> setShowText(true)} />
                </div>
     
          {/* for information */}
          {showText && (<p className='text-[17px] text-gray-600 w-3xl text-center m-auto mb-[30px] mt-[40px] font-mono max-w-fit'>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Culpa earum cum, ipsum distinctio numquam ad dolore reiciendis obcaecati pariatur nemo modi amet ut, minima cupiditate, a aspernatur officia quibusdam. Nostrum.
            </p>)}
          
            </header>
            </>
  )
}

export default Hero;
