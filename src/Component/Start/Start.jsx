import React from 'react'
import trendImg from '../../assets/trend.jpg';
import { useNavigate } from 'react-router-dom';
export default function Start() {
  
  let navigate = useNavigate();

  let handleClick = () => {
    navigate("/signup");
  }

  return <>
  <div className="text-warning text-center d-flex flex-column justify-content-center align-items-center" style={{
  backgroundImage: `url(${trendImg})`,
  height: '100vh',
  backgroundSize: 'cover',
  backgroundPosition: 'center'
}}
>
  <h1 className="mb-3 text-warning-emphasis">Welcome to our Website</h1>
  <p className="mb-4 text-warning-emphasis">This Website about Trend Movie and Tv</p>
  <div>
    <button className="btn text-warning bg-dark me-2 fs-5 px-5" onClick={handleClick} >Let's Go</button>
  </div>
</div>

  </>
}
