import React from 'react'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'

function Dashboard() {
  return (
    <div>
      <h1>DashBoard</h1>
      <nav>
        <Link to='/dashboard/profile'>Profile</Link>
        <Link to='/dashboard/order'>Orders</Link>
        <Link to='/dashboard/setting'>Setting</Link>
      </nav>
      <Outlet></Outlet>
    </div>
  )
}

export default Dashboard
