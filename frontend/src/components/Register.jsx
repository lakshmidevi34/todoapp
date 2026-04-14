import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import { FaUserTie } from "react-icons/fa";
function Register() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  let [registerErr, setRegisterErr] = useState("");
  const navigate = useNavigate();

  const onFormSubmit = async (newUser) => {
    newUser.todos = [];

    try {
      let res = await axios.post(
        'http://localhost:8000/user-api/user',
        newUser
      );

      if (res.status === 201) {
        navigate("/login");
      } else {
        setRegisterErr("Registration failed");
      }

    } catch (err) {
      if (err.response) {
        setRegisterErr(err.response.data.message);
      } else {
        setRegisterErr("Server not responding");
      }
    }
  };

  return (
  <div className="container vh-100 d-flex justify-content-center align-items-center">

    <div
      className="row shadow rounded overflow-hidden"
      style={{ maxWidth: "850px", width: "100%" }}
    >

      {/* LEFT SIDE - FORM */}
      <div className="col-md-7 p-4 d-flex flex-column justify-content-center">

        <h1 className="text-center text-primary mb-4">
          <FaUserTie /> User Registration
        </h1>

        {registerErr.length !== 0 &&
          <p className="fs-5 text-warning text-center">{registerErr}</p>
        }

        <form onSubmit={handleSubmit(onFormSubmit)}>

          {/* NAME */}
          <div className="mb-3">
            <input
              type="text"
              {...register("name", { required: true, minLength: 3 })}
              className="form-control"
              placeholder="Name"
            />
            {errors.name?.type === "required" &&
              <p className="text-danger">Name is required</p>}
            {errors.name?.type === "minLength" &&
              <p className="text-danger">Minimum 3 characters</p>}
          </div>

          {/* EMAIL */}
          <div className="mb-3">
            <input
              type="email"
              {...register("email", {
                required: true,
                pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
              })}
              className="form-control"
              placeholder="Email"
            />
            {errors.email?.type === "required" &&
              <p className="text-danger">Email is required</p>}
            {errors.email?.type === "pattern" &&
              <p className="text-danger">Invalid email format</p>}
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <input
              type="password"
              {...register("password", {
                required: true,
                minLength: 6
              })}
              className="form-control"
              placeholder="Password"
            />
            {errors.password?.type === "required" &&
              <p className="text-danger">Password is required</p>}
            {errors.password?.type === "minLength" &&
              <p className="text-danger">Minimum 6 characters</p>}
          </div>

          <button className="btn btn-primary w-100">Register</button>

          <p className='text-center mt-2'>
            Login if registered before
          </p>

          <NavLink className="nav-link text-center text-primary" to="/login">
            Login?
          </NavLink>

        </form>
      </div>

      {/* RIGHT SIDE - IMAGE */}
      <div className="col-md-5 p-0 d-none d-md-block">
        <img
          src="https://i.pinimg.com/736x/6c/e3/6f/6ce36fade242f2da7ceee16147437fe8.jpg"
          alt="register"
          className="img-fluid h-100 w-100"
          style={{ objectFit: "cover" }}
        />
      </div>

    </div>
  </div>
);
}

export default Register;
