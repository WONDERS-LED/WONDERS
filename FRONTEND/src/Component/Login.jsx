import React, { useContext, useRef, useState } from "react";
import { Link, useNavigate } from 'react-router-dom'
import { GoogleLogin } from "@react-oauth/google"
import { AuthContext } from "../Context/CreatedContexts.jsx";
import { isValidEmail } from "../utils/validator.js";
import { toast } from "react-toastify";


const Login = () => {

  const { userSignUp, userLogin, googleSignIn, loading } = useContext(AuthContext)

  const [isSignUp, setIsSignUp] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [userData, setUserData] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [isFocused, setFocused] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()

  const toogleSignUp = () => {
    setIsSignUp(prev => !prev)
    setTimeout(() => {
      setShowSignUp(prev => !prev)
    }, 400)
  }

  const userDetails = (name, e) => {
    setUserData({ ...userData, [name]: e.target.value })
  }

  const tooglePassword = () => {

    const input = inputRef.current
    if (!input) {
      return
    }

    const cursorPosition = input.selectionStart

    setShowPassword(prev => !prev)

    setTimeout(() => {
      input.focus()
      input.setSelectionRange(cursorPosition, cursorPosition)
    }, 0)
  }


  const submitHandler = async () => {

    if (!userData.email || !userData.password) {
      toast.error("Email and password are required")
      return
    }

    if (!isValidEmail(userData.email)) {
      toast.error("Email format is wrong")
      return
    }

    if (userData.password.length < 6) {
      toast.error("Password Length Should be at least 6 Character Long")
      return
    }

    if (isSignUp && !userData.name) {
      toast.error("Name is required for signup")
      return
    }
    try {
      let response;
      if (isSignUp) {
        response = await userSignUp(userData)

      } else if (!isSignUp) {
        response = await userLogin(userData)
      }
      if (!response) {
        console.log("Not Getting any response")
        return
      }

      navigate('/home')
    } catch (error) {
      console.error(error)
      toast.error(error?.response?.data?.message)
    }
  }

  return (
    <section className="my-10 md:my-0 min-h-screen flex justify-center items-center bg-gray-100">
      <div className="relative flex flex-col md:flex-row w-150 h-screen py-5  md:w-225 md:h-130 rounded-2xl overflow-hidden shadow-2xl bg-white">

        {/* FORM PANEL */}
        <div
          className={`md:absolute top-0 md:left-0 h-fit md:h-full w-full md:w-1/2 bg-white
          flex flex-col justify-center items-center px-5 md:px-10
          transition-all duration-700 ease-in-out
          ${isSignUp ? " md:translate-x-full" : "md:translate-x-0"}`}
        >
          <h2 className="w-full text-center text-3xl md:text-4xl font-semibold text-[#84BD00] mb-4">
            {showSignUp ? "Create Account" : "Sign In"}
          </h2>

          <GoogleLogin
            onSuccess={async (credentialResponse) => {
              try {

                const token = credentialResponse.credential

                if (!token) {
                  toast.error("Google authentication failed")
                  return
                }

                await googleSignIn(token)
                navigate('/home')
              } catch (error) {
                console.error(error)
                toast.error(error?.response?.data?.message || "Google Login Failed")
              }
            }}
            onError={() => {
              toast.error("Google Login Failed")
            }}
          />
          <p className="text-gray-500 text-sm md:text-normal mt-3 mb-6">
            {showSignUp
              ? "Use your email for registration"
              : "or use your email and password"}
          </p>

          {isSignUp && (
            <input
              type="text"
              placeholder="Your Name"
              onChange={(e) => userDetails("name", e)}
              className="border-b-2 border-[#84BD00] w-full py-2 mb-4 outline-none"
            />
          )}

          <input
            type="email"
            placeholder="Enter Email id"
            name="email"
            required
            onChange={(e) => userDetails("email", e)}
            className="border-b-2 border-[#84BD00] w-full py-2 mb-4 outline-none"
          />

          <div
            className="relative flex w-full items-center justify-center">
            <input
              ref={inputRef}
              type={showPassword ? "text" : "password"}
              placeholder="Password (at least 6 character)"
              onChange={(e) => userDetails("password", e)}
              onFocus={() => setFocused(true)}
              onBlur={() => {
                setFocused(false)
                setShowPassword(false)
              }}
              className="border-b-2 border-[#84BD00] w-full py-2  outline-none"
            />
            {
              isFocused && userData?.password?.length > 0 ? (
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    tooglePassword()
                  }
                  }
                  className="absolute right-2 cursor-pointer">
                  {
                    showPassword ? <i className="fa-solid fa-eye-slash fa-lg"></i>
                      : <i className="fa-solid fa-eye fa-lg"></i>
                  }
                </button>
              ) : null

            }
          </div>
          {loading ?
            (<button
              disabled
              className="bg-[#84BD00]/50 mt-5 text-white px-10 py-3 rounded-full font-semibold cursor-not-allowed">
              Loading...
            </button>
            )
            :
            (<button
              onClick={() => submitHandler()}
              className="bg-[#84BD00] mt-5 text-white px-10 py-3 rounded-full font-semibold cursor-pointer">
              {showSignUp ? "Sign Up" : "Sign In"}
            </button>
            )

          }



          {!showSignUp && <Link to='/user/forgot-password' className="mt-5 text-gray-600 font-medium transition-all">Forgot Password?</Link>}
        </div>

        {/* GREEN PANEL */}
        <div
          className={`md:absolute bottom-55 md:top-0 md:right-0 h-fit md:h-full w-full md:w-1/2 bg-white md:bg-[#84BD00]
          flex flex-col justify-center items-center text-white px-10
          transition-all duration-700 ease-in-out
          ${isSignUp ? "md:-translate-x-full" : "md:translate-x-0"}`}
        >
          <h2 className="text-4xl font-semibold mb-4 hidden md:block">
            {showSignUp ? "Hello, Friend!" : "Welcome Back!"}
          </h2>

          <p className="text-center mb-8 hidden md:block">
            {showSignUp
              ? "Enter your details and start your journey"
              : "To keep connected, please login"}
          </p>

          <button
            onClick={() => {
              toogleSignUp()
            }}
            className="border-2 border-white mt-4 md:mt-0 px-10 py-3 rounded-full
            md:hover:bg-white bg-[#84BD00]  md:bg-none md:hover:text-[#84BD00] transition-all font-semibold cursor-pointer"
          >
            {showSignUp ? "Sign In" : "Sign Up"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Login;
