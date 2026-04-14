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
    
    <div className="row shadow rounded overflow-hidden" style={{ maxWidth: "800px", width: "100%" }}>
      
      {/* LEFT IMAGE (SMALLER) */}
      <div className="col-md-5 p-0 d-none d-md-block">
        <img
          src="https://i.pinimg.com/1200x/16/e6/0d/16e60d520691a9a711ee0896c90c30d4.jpg"
          alt="login"
          className="img-fluid h-100 w-100"
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* RIGHT FORM */}
      <div className="col-md-7 p-4 d-flex flex-column justify-content-center">

        <h1 className="text-center text-success mb-4">
          <CiUser /> User Login
        </h1>

        {loginErrMessage.length !== 0 &&
          <p className="text-danger text-center fs-5">{loginErrMessage}</p>
        }

        <form onSubmit={handleSubmit(onLoginFormSubmit)}>

          <div className="mb-3">
            <input
              type="email"
              {...register("email", { required: true })}
              className="form-control"
              placeholder="Email"
            />
            {errors.email && <p className="text-danger">Email is required</p>}
          </div>

          <div className="mb-3">
            <input
              type="password"
              {...register("password", { required: true })}
              className="form-control"
              placeholder="Password"
            />
            {errors.password && <p className="text-danger">Password is required</p>}
          </div>

          <button className="btn btn-success w-100">Login</button>

          <p className='text-center mt-2'>
            Register if you don't have login
          </p>

          <NavLink className="nav-link text-center text-primary" to="/register">
            Register?
          </NavLink>

        </form>
      </div>

    </div>
  </div>
);
}

export default Login;
