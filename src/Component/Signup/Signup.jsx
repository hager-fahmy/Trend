import React from 'react'
import x from '../../Image/trend.jpg'
import {useFormik} from "formik";
import * as Yup from "yup"
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export default function Signup() {

let navigate=useNavigate()

   async function AuthApi(value) {
        let {data}=await axios.post(`https://note-sigma-black.vercel.app/api/v1/users/signUp`,value)
        console.log(data);
    toast.success("Welcome To Login",{position:"top-right"})
        navigate("/login")
    }

    let validationSchema=Yup.object({
        name:Yup.string().min(4,"Name Should be big that 4").max(15,"Name Should be less that 15").required("Name is Required"),
         email:Yup.string().email("Email Invaild").required("Email is Required"),
    password:Yup.string().required("password is Required"),
    age:Yup.number().min(18,"Age should be  big that 18").max(80,"Age should be  less that 80").required("Age is Required"),
    phone:Yup.string().matches(/^01[0125][0-9]{8}$/,"Phone is Invaild").required("Phone is required ")
    })
    
    let formikAuth=useFormik({
    initialValues:{
  name:"",
     email:"",
    password:"",
    age:"",
    phone:"",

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
              <h3 className=' text-center text-white py-2 mb-3 bg mt-2'>Register</h3>

              <form onSubmit={formikAuth.handleSubmit}>

                    <div className="form-group mb-3">
                      <label htmlFor="Name" className='mb-2 h4'>Name</label>
                      <input type="text" id='Name'
                      value={formikAuth.values.name}
                    onChange={formikAuth.handleChange}

                        name="name" placeholder='Enter Name' className='form-control borderimg'  />
                          {formikAuth.errors.name&&formikAuth.touched.name?<div className=' alert alert-danger'>{formikAuth.errors.name}</div>:""}

                  </div>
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
                     <div className="form-group">
                      <label htmlFor="Age" className='mb-2 h4'>Age</label>
                      <input type="number" id='Age' 
                       value={formikAuth.values.age}
                     onChange={formikAuth.handleChange}
                      name="age" placeholder='Enter Age' className='form-control borderimg'  />
       {formikAuth.errors.age&&formikAuth.touched.age?<div className=' alert alert-danger'>{formikAuth.errors.age}</div>:""}

                  </div>
  
        <div className="form-group">
                      <label htmlFor="Phone" className='mb-2 h4'>Phone</label>
                      <input type="tel" id='Phone'  name="phone"
                       value={formikAuth.values.phone}
                     onChange={formikAuth.handleChange}
                      placeholder='Enter Phone' className='form-control borderimg'  />
{formikAuth.errors.phone&&formikAuth.touched.phone?<div className=' alert alert-danger'>{formikAuth.errors.phone}</div>:""}

                  </div>

                  <div className=" d-flex justify-content-center mt-3">
                      <button type="submit" className='border border-none p-2 px-4 rounded rounded-2 text-warning bg-dark mb-3'>Register</button>
                  </div>
              </form>
          </div>
      </div>
    </div>
  
  </>
}
