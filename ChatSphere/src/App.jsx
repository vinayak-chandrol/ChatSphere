import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Chat from './pages/Chat/Chat'
import Login from './pages/Login/Login'
import ProfileUpdate from './pages/ProfileUpdate/ProfileUpdate'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/chat' element={<Chat/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/ProfileUpdate' element={<ProfileUpdate/>}/>        
      </Routes>
    </div>
  )
}

export default App