import React from 'react'
import x from '../../Image/trend.jpg'
import {useFormik} from "formik";
import * as Yup from "yup"
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Login({saveLoginData}) {
let navigate=useNavigate()

   async function AuthApi(value) {
        let {data}=await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signIn`,value)
        console.log(data);
        toast.success("Welcome To Home",{position:"top-right"})
        localStorage.setItem("token",data.token)
        saveLoginData()
        navigate("/home")
    }

let validationSchema=Yup.object({
     email:Yup.string().email("Email Invaild").required("Email is Required"),
password:Yup.string().required("password is Required"),
})

let formikAuth=useFormik({
initialValues:{
 email:"",
password:"",
},
validationSchema:validationSchema,
onSubmit:(value)=>AuthApi(value)

    })

  return <>
  <div className="container">
    <div className="row">
        <div className="col-md-6">
<img src={x} className='w-100 mt-5 mb-5 rounded-3' alt="" />
        </div>
        <div className="col-md-6">
            <h3 className=' text-center text-white py-2 mb-3 bg mt-5'>Login</h3>

            <form onSubmit={formikAuth.handleSubmit}>

                <div className="form-group mb-3">
                    <label htmlFor="Email" className='mb-2 h4'>Email</label>
                    <input type="email" id='Email'  
                    value={formikAuth.values.email}
                    onChange={formikAuth.handleChange}
                      name="email" placeholder='Enter Email' className='form-control borderimg'  />
  {formikAuth.errors.email&&formikAuth.touched.email?<div className=' alert alert-danger'>{formikAuth.errors.email}</div>:""}
                </div>
                  <div className="form-group">
                    <label htmlFor="Password" className='mb-2 h4'>Password</label>
                    <input type="password" id='Password' 
                     value={formikAuth.values.password}
                     onChange={formikAuth.handleChange}
                    name="password" placeholder='Enter Password' className='form-control borderimg'  />
                      {formikAuth.errors.password&&formikAuth.touched.password?<div className=' alert alert-danger'>{formikAuth.errors.password}</div>:""}

                </div>

                <div className=" d-flex justify-content-center mt-3">
                    <button type="submit" className='border border-none p-2 px-4 rounded rounded-2 text-warning bg-dark mb-3'>Login</button>
                </div>
            </form>
        </div>
    </div>
  </div>
  
  </>
}
