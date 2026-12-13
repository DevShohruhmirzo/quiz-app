import React, { useState, useEffect } from 'react'
import "./Navbar.css"
import { Link, useParams } from 'react-router-dom';
import logoImage from "../../public/shnlogo.png"
const toggleMode = () => {
  return localStorage.getItem("darkMode") || "light";
}

function Navbar() {
  const { title } = useParams();
  const [theme, setTheme] = useState(toggleMode())

  const handleThemeToggle = () => {
    const newTheme = theme == "dark-mode" ? "light" : "dark-mode";
    setTheme(newTheme)
  }
  useEffect(() => {
    document.body.classList = ""
    document.body.classList.add(theme)
    localStorage.setItem("darkMode", theme)
  }, [theme])

  return (
    <div className='navbar__head'>
      <div className="navbar__container">
        <Link to="/"><img width={120} src={logoImage} alt="" /></Link>
        <div>{title}</div>
        <div className='dark__btn' onClick={handleThemeToggle}>
          <input type="checkbox" checked={theme == "dark-mode"} readOnly />
          <span>
            <span></span>
            <span></span>
          </span>
        </div>
      </div>
    </div>
  )
}

export default Navbar
