import React from 'react'
import Home from './Home'
import About from './About'
import './Box.css'
import{BrowserRouter,Routes,Route}from 'react-router-dom'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={ <Home />} />
        <Route path="/about" element={ <About />} />
      </Routes>
    </div>
  )
}

export default App