import React from 'react'

const NavBar = ({ role }) => {
  return (
    <nav className='bg-green-500 text-white p-4'>
      <h1 className='font-bold'>EcoLearn - {role.toUpperCase()} Dashboard</h1>
    </nav>
  )
}

export default NavBar
