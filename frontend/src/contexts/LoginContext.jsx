import React, { useState } from 'react'
import { createContext } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

// create context object
export const loginContextObj = createContext()

function LoginContext({ children }) {

  const [loginStatus, setLoginStatus] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)
  const [loginErrMessage, setLoginErrorMessage] = useState("")

  //  USER LOGIN
  const userLogin = async (userCredObj) => {
    try {
      let res = await axios.post(
        "http://localhost:8000/user-api/login",
        userCredObj,
        { withCredentials: true }
      )

      if (res.status === 200) {
        setCurrentUser(res.data.payload)
        setLoginStatus(true)
        setLoginErrorMessage("")
      }

    } catch (err) {
      console.log("err is", err)
      setLoginErrorMessage(err.response?.data?.message || "Login failed")
      setLoginStatus(false)
    }
  }

  //  USER LOGOUT (FRONTEND STATE RESET)
  const userLogout = () => {
    setLoginStatus(false)
    setCurrentUser(null)
    setLoginErrorMessage("")
  }

  // REFRESH
  const pageRefresh= async()=>{
    try{
      let res=await axios.get("http://localhost:8000/refresh",{
        withCredentials:true,
      });
      setCurrentUser(res.data.payload);
      setLoginStatus(true);
      setLoginErrorMessage("");
    }catch(err){
      //when no token exists OR expires token -> refresh fails -> user is not logged in.
      if(err.response?.status===401){
        setLoginStatus(false);
        setCurrentUser(null);
        //DO NOT show any message during initial load
        return;
      }
      console.log("Unexpected error:",err);
    }
  };
useEffect(()=>{
  pageRefresh();
},[]);
  return (
    <loginContextObj.Provider
      value={{
        loginStatus,
        currentUser,
        loginErrMessage,
        setCurrentUser,
        userLogin,
        userLogout,
      }}
    >
      {children}
    </loginContextObj.Provider>
  )
}

export default LoginContext
