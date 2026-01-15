import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useContext } from 'react'
import { loginContextObj } from '../contexts/LoginContext'
import { useNavigate } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import { CiUser } from "react-icons/ci";
function Login() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const { userLogin, loginErrMessage,loginStatus } = useContext(loginContextObj);

  const navigate=useNavigate();
  const onLoginFormSubmit = (userCredObj) => {
    // console.log("Login data:", userCredObj);
    userLogin(userCredObj);
  };

useEffect(()=>{
  if(loginStatus==true){
    //navigate to userprofile
    navigate("/profile");
  }
})
  return (
    <div className="container vh-100 d-flex justify-content-center align-items-center">

      <div style={{ width: "100%", maxWidth: "420px" }}>
        
        <h1 className="text-center text-success mb-4"><CiUser />User Login</h1>

        {/* ✅ display backend login error */}
        {loginErrMessage.length !== 0 &&
          <p className="text-danger text-center fs-5">{loginErrMessage}</p>
        }

        <form
          className="border p-4 rounded shadow bg-white"
          onSubmit={handleSubmit(onLoginFormSubmit)}
        >

          {/* EMAIL */}
          <div className="mb-3">
            <input
              type="email"
              {...register("email", { required: true })}
              className="form-control"
              placeholder="Email"
            />
            {errors.email?.type === "required" &&
              <p className="text-danger">Email is required</p>}
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <input
              type="password"
              {...register("password", { required: true })}
              className="form-control"
              placeholder="Password"
            />
            {errors.password?.type === "required" &&
              <p className="text-danger">Password is required</p>}
          </div>

          <button className="btn btn-success w-100">Login</button>
          <p className='text-center mt-2'>Register if you don't have login</p>
          <NavLink className="nav-link text-center text-primary" to="/register">Register?</NavLink>
        </form>
      </div>
    </div>
  )
}

export default Login;
