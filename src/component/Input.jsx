
import { useNavigate } from 'react-router-dom';

function Input() {
  const navigate = useNavigate();
  const handelSubmit = (e) => {
   e.preventDefault();
       navigate('/users');
  }
  return (
      <form action=""  onSubmit={handelSubmit}>
      <input type="text" className='text-[17px] px-[10px] py-[5px] border-gray-500 border-[2px] w-[200px] rounded-[10px] mr-[20px]'required placeholder='search' />
      <button className='bg-blue-500  px-[30px] py-[5px] rounded-full text-white hover:bg-blue-400 m-auto text-center '  >Sign in</button>
    </form>
  )
}

export default Input