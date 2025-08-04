import React from 'react'

const Button=({ btnName, handleclick }) =>{
  return (
      <button onClick={handleclick}  className='bg-blue-500  px-[30px] py-[5px] rounded-full text-white hover:bg-blue-400 m-auto text-center '  >
         {btnName}
    </button>
  )
}

export default Button