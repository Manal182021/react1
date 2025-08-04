import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Userslist = () => {
    const [users, setUsers] = useState([])
    useEffect(() =>{
        fetch(`https://jsonplaceholder.typicode.com/users`)
            .then((res) => res.json())
            .then((data) => setUsers(data)) ;
} ,[])

  return (
      <ul className='text-center text-gray-800 text-[23px] font-mono flex flex-col justify-center items-center gap-4'>
          {users.map((user) =>(
              <li key={user.id} className=' bg-blue-200 w-[500px] rounded-[20px] hover:bg-blue-800 hover:text-white'>
                  <Link to={`/users/${user.id}`}>
                      {user.name} 
                      </Link>
          </li>
          ))
          }
      </ul>
  )
}

export default Userslist;