import { useState } from 'react'

import './App.css'
import { Route, Routes } from 'react-router-dom'
import RootLayout from './components/sections/rootlayouts/RootLayout'
import Home from './pages/homepage/Home'
import AboutMe from './pages/about_me/AboutMe'
import Education from './pages/education/Education'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
                 {/* Define your routes here */} 
          <Route path='/' element={<RootLayout/>}>
                <Route path='/' element={<Home/>} />
                <Route path='/about' element={<AboutMe/>} />
                <Route path='/education' element={<Education/>} />
          </Route>
      </Routes>
    </>
  )
}

export default App
