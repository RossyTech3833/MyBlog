import { useState } from 'react'
import './App.css'
import {BrowserRouter as Router,Routes,Route}  from 'react-router-dom'
import Navbar from './component/Navbar'
import Home from './component/Home'
import Home1 from './component/Home1'
import News from './component/News'
import Entertainment from './component/Entertainment'
import Extra from './component/Extra'
import DailyTravel from './component/DailyTravel'
import Religion from './component/Religion'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import CategoriesPage from './component/CategoriesPage'

function App() {
 

  return (
    <>
     <Router>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path="/post/:id" element={<Home1 />} />
        <Route path='/Entertainment' element={<Entertainment/>} />
        <Route path='/News' element={<News/>} />
        <Route path='/Extra' element={<Extra/>} />
        <Route path='/DailyTravel' element={<DailyTravel/>} />
        <Route path='/Religion' element ={<Religion/>} />
        <Route path='/AdminLogin' element={<AdminLogin/>} />
        <Route path='/AdminDashboard' element={<AdminDashboard/>} />
<Route path="/category/:categoryName" element={<CategoriesPage />} />
      </Routes>
     </Router>
      
    </>
  )
}

export default App
