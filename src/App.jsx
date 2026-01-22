import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar/Sidebar'
import Footer from './components/Footer'
import { useState } from 'react'
import Overview from './components/Sidebar/Overview'
import Details from './components/Sidebar/Details'
import './App.css'

const App = () => {
   const [currentPage, setCurrentPage] = useState('overview')

  return (
    <>
    <Navbar/>
    <Sidebar activePage={currentPage} onNavigate={setCurrentPage}/>
    <Footer/>
    
     <div className="content-wrapper"> 
            {currentPage === 'overview' && <Overview />}
            {currentPage === 'details' && <Details />}
        </div>
    </>
  )
}

export default App