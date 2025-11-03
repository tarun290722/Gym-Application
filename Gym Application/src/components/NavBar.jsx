import React from 'react'
import Logo from '../assets/images/Logo.png'
import {Link} from 'react-router-dom'
const NavBar = () => {
  return (
        <header className="navbar flex flex-row justify-center align-center">
    <div className="logo" >
        <img src={Logo} alt="" /> 
    </div>
    <nav>
      <Link to="/" className="active">Home</Link>
      <a href="/#exercises">Exercises</a>
    </nav>
  </header>
  )
}

export default NavBar
