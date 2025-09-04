import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
import Navbar from '../Navbar/Navbar'

export default function Layout({logindata , setLoginData}) {
  return <>
  <Navbar logindata={logindata} setLoginData={setLoginData}/>
  <Outlet></Outlet>
  <Footer/>
  </>
}
