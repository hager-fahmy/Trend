import React from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom';

export default function Navbar({logindata , setLoginData}) {

  let navigate = useNavigate();

  function Logout() {
    localStorage.removeItem('token')
    setLoginData(null)
    navigate("/");
  }
   
  return <>
<nav className="navbar navbar-expand-lg bg-dark">
  <div className="container-fluid">
    <Link className="navbar-brand text-warning" to="">Trend</Link>
    <button className="navbar-toggler bg-warning border border-5 border-white " type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      {logindata? <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link text-warning-emphasis" to="home">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-warning-emphasis" to="movie">Movie</Link>
        </li>    
        <li className="nav-item">
          <Link className="nav-link text-warning-emphasis" to="tv">Tv</Link>
        </li>    
      </ul> :""}
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        {logindata? <li className="nav-item">
          <Link className="nav-link text-warning" onClick={Logout}>Logout</Link>
        </li>  :<>
        <li className="nav-item">
          <Link className="nav-link text-warning" to="login">Login</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-warning" to="signup">Signup</Link>
        </li>   
        </>
        }           
      </ul>
    </div>
  </div>
</nav>
  </>
}
