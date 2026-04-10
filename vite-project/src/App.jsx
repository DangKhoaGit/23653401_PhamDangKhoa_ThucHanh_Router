import { useState } from 'react'
import './App.css'
import {Routes, Route, Link } from 'react-router-dom'
import Home from './component/Home'
import About from './component/About'
import Contact from './component/Contact'
import NotFound from './component/NotFound'
import Dashboard from './component/dashboard/Dashboard'
import Order from './component/dashboard/Order'
import Setting from './component/dashboard/Setting'
import Profile from './component/dashboard/Profile'
import Product from './component/product'


function App() {
  return (
    <>
      <nav>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
        <Link to='/dashboard'>Dashboard</Link>
        <Link to='/product'>Product</Link>
      </nav>

      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='*' element={<NotFound/>}></Route>

        <Route path='/dashboard' element={<Dashboard/>}>
          <Route path='profile' element= {<Profile/>}></Route>
          <Route path='order' element= {<Order/>}></Route>
          <Route path='Setting' element= {<Setting/>}></Route>
        </Route>

        <Route path='/product' element={<Product></Product>}></Route>

      </Routes>
    </>
  )
}

export default App
