import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { loginContextObj } from '../contexts/LoginContext'
import { MdLogout } from "react-icons/md";
import { SiSimplelogin } from "react-icons/si";
import { FiUserPlus } from "react-icons/fi";
function Header() {

  const { loginStatus, userLogout, currentUser } = useContext(loginContextObj)
  const navigate = useNavigate()

  const handleLogout = () => {
    userLogout()
    navigate('/login')
  }

  return (
    <nav className='bg-transparent'>
      <ul className="nav justify-content-end">

        {loginStatus === false ? (
          <>
            <li className="nav-item">
              <NavLink className="nav-link" to="/login"><SiSimplelogin />Login</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/register"><FiUserPlus />Register</NavLink>
            </li>
          </>
        ) : (
          <>
            {/*  SHOW LOGGED IN USER */}
            <li className="nav-item nav-link text-danger fw-bold">
              {currentUser?.email}
            </li>

            {/*  LOGOUT BUTTON */}
            <li className="nav-item">
              <button
                className="btn btn-link nav-link fw-bold"
                onClick={handleLogout}
              >
                <MdLogout />
              </button>
            </li>
          </>
        )}

      </ul>
    </nav>
  )
}

export default Header
