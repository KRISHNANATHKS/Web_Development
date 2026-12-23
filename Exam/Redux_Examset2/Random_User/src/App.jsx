import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import SavedUsers from './Pages/Saved'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/savedusers' element={<SavedUsers />} />
    </Routes>
  )
}

export default App