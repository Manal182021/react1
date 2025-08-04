
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Nav from './layout/Nav'
import About from './pages/About'
import Home from './pages/Home'
import Users from './pages/Users'

import UserData from './pages/UserData'

function App() {
  return (
    <>
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/users' element={<Users />} />
          <Route path='/users/:id' element={<UserData/>}/>
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App