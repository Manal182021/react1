import React from 'react'
import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();
  const handleSubmit = (e) => {
   e.preventDefault();
       navigate('/');
}
  return (
    <>
      <section id='about' className=' h-screen bg-linear-to-r from-cyan-500 to-red-100 max-h-fit'>
      <form action="" onSubmit={handleSubmit} className='pt-[100px] '>
        <div class="border-b border-gray-900/10 pb-12 flex flex-col justify-center items-start pl-[30px] bg-white w-[500px] m-auto rounded-[20px]">
         <h2 class="text-base/7  text-gray-900 text-[30px] p-[30px] font-mono font-extrabold m-auto" >Login</h2>
         <p class="mt-1 text-sm/6 text-gray-600 mb-[20px]">This information will be displayed publicly so be careful what you share.</p>
         < label htmlFor="username"className='text-[17px]'>User Name</label>
        <input type="text" id='username' placeholder='Enter your full name'required className='w-100 border-b-[2px] border-gray-400 p-[5px] ' />
            <br />
               <label htmlFor="email" className='text-[17px]'>Email</label>
        <input type="email" id='email' required  placeholder='your email' className='w-100 border-b-[2px] border-gray-400 p-[5px] ' />
            <br />
             <label htmlFor="pass" className='text-[17px]'>Password</label>
        <input type="password" id='pass' className='w-100 border-b-[2px] border-gray-400 p-[5px] '/>
            <br />
             <label htmlFor="confpass" className='text-[17px]'>Confirm Password</label>
        <input type="password" id='confpass' className='w-100 border-b-[2px] border-gray-400 p-[5px] mb-[30px] ' />
        <br />
          <button type="submit" className='bg-blue-500 w-100 text-white px-4 py-2 rounded-[10px]'>Submit</button>
          </div>
        </form>
        </section>
    </>
  )
}

export default About;