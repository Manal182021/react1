import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';

function UserData() {
    const { id } = useParams();
    const [user, setUser] = useState([]);
    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((res) => res.json())
            .then((data) => setUser(data));
    },[id])
  return (
     
      <section className='mt-[200px]  '>
          <div className="info flex flex-col justify-center items-center bg-blue-100 w-[500px] m-auto py-[30px] px-[50px] rounded-[50px] hover:scale-125 hover:bg-blue-300 transition delay-150 duration-300 ease-in-out">
          <h2 className=' text-gray-800 text-[30px]'>{user.name}</h2>
          <h3 className='text-gray-500 text-[20px] py-[10px]'>{user.phone}</h3>
          <h3 className='text-blue-800 text-[20px] '>{user.email}</h3>
              <h3 className='text-gray-500 text-[20px] py-[10px]'>{user.address?.city}, {user.address?.street}</h3>
        </div>
     </section>
    
  )
}

export default UserData;