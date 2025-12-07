import React from 'react'
import Login from './components/login/Login'
import Register from './components/register/Register'
import Home from './components/Home/Home'
import { Route,Routes } from 'react-router-dom'
import Protected from './components/protectedroute/Protected'
import Verify from './components/verifyemail/Verify'
function App() {
  
  return (
    <Routes >
      <Route path='/' element={<Protected Component={Home}/>}/>
      <Route path='/verify/:email' element={<Verify/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path="/*" element={<>
        <div>
          404 {window.location.pathname} is not avalaible
        </div>
      </>}/>

    </Routes>
  )
}

export default App