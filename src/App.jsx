import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Component/Layout/Layout'
import Home from './Component/Home/Home'
import Movie from './Component/Movie/Movie'
import Tv from './Component/Tv/Tv'
import Login from './Component/Login/Login'
import Signup from './Component/Signup/Signup'
import Logout from './Component/Logout/Logout'
import Start from './Component/Start/Start'
import {Toaster} from "react-hot-toast"
import MovieDetails from './Component/Details/MovieDetails'
import TvDetails from './Component/Details/TvDetails'
import{jwtDecode} from 'jwt-decode'
import { useEffect, useState } from 'react'

export default function App() {
  let [logindata,setLoginData]=useState(null)

  function saveLoginData() {
    let encodedToken=localStorage.getItem("token")
    let decodedToken=jwtDecode(encodedToken)    
    console.log(decodedToken)
    setLoginData(decodedToken)
  }

  useEffect(()=>{
    if (localStorage.getItem("token")!=null) {
          saveLoginData()
    }
  },[])


  let routers=createBrowserRouter([
    {path:"",element:<Layout logindata={logindata} setLoginData={setLoginData}/>,children:[
      {index:true,element:<Start/>},
      {path:"home",element:<Home/>},
      {path:"movie",element:<Movie/>},
      {path:"moviedetails/:id",element:<MovieDetails/>},
      {path:"tvdetails/:id",element:<TvDetails/>},
      {path:"tv",element:<Tv/>},
      {path:"login",element:<Login saveLoginData={saveLoginData}/>},
      {path:"signup",element:<Signup/>},
      {path:"logout",element:<Logout/>}
    ]
  }
  ])

  return <>
  <Toaster/>
  <RouterProvider router={routers}></RouterProvider>
  </>
}
