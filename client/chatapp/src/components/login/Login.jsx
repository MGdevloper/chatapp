import { GravityStarsBackground } from '../animate-ui/components/backgrounds/gravity-stars';
import "@/index.css";
import React, { useEffect, useState } from "react";
import { InputField } from "../Inputfield";
import toast from "react-hot-toast";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function Login() {
  
  let navigate=useNavigate()
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit =async (e) => {
    e.preventDefault();

    // console.log("Login Submitted:", JSON.stringify(form));

    // API CALL – login user
    try{
        axios.defaults.withCredentials = true

        let res=await axios.post("http://192.46.209.204:5000/login",form)    

      
        res=res.data
        // console.log(res);
        
        if(res.succsess==false){

          toast.error(JSON.stringify(res.message))
          
        } 


        else if(res.succsess==true){


          // localStorage.setItem("jwttoken",res.jwttoken)
          axios.defaults.withCredentials=true
          let res=await axios.post("http://192.46.209.204:5000/verify")
          // console.log(res.data);
          
        
          if(res.data.verified==false){
            navigate(`/verify/${res.data.email}`)
            

          }
          if(res.data.verified==true){

            navigate("/")
          }
        }
    }
    catch(err){
        toast.error("server error")
        console.log(err);
        
    }
  };

  return (
    <>
      <GravityStarsBackground
        starsOpacity={5}
        glowIntensity={80}
        className="fixed inset-0 w-full h-full bg-black -z-50 text-white"
      />

      <div className="w-full min-h-screen flex justify-center items-center p-4 sm:p-8 lg:py-12">
        <form
          className="backdrop-blur-sm bg-white/4 shadow-2xl rounded-3xl px-6 sm:px-10 py-8 sm:py-10 w-full max-w-lg md:max-w-2xl flex flex-col gap-6 border border-white/12"
          onSubmit={handleSubmit}
        >
          {/* LOGO + TITLE */}
          <div className="flex flex-col items-center mb-2 text-center">
            <div className="mb-3 p-3 rounded-full bg-linear-to-r from-[#6C63FF] to-blue-500 shadow-lg shadow-[#6C63FF]/50">
              <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="24" fill="white" opacity="0.1" />
                <text
                  x="50%"
                  y="55%"
                  textAnchor="middle"
                  fill="white"
                  fontSize="16"
                  fontWeight="bold"
                  fontFamily="sans-serif"
                  dy=".3em"
                >
                  LC
                </text>
              </svg>
            </div>
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-white via-[#6C63FF] to-blue-400 tracking-tight">
              Welcome Back
            </h1>
            <p className="text-white/50 text-sm mt-1">
              Login to continue your journey
            </p>
          </div>

          {/* INPUT FIELDS */}
          <div className="flex flex-col gap-5 w-full">
            <InputField
              name="email"
              type="email"
              label="Email"
              value={form.email}
              onChange={handleChange}
            />

            <InputField
              name="password"
              type="password"
              label="Password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="mt-2 py-3.5 rounded-xl bg-linear-to-r from-[#6C63FF] to-blue-500 text-white font-semibold text-base shadow-lg shadow-[#6C63FF]/40 hover:shadow-xl hover:shadow-[#6C63FF]/60 hover:scale-105 transition-all duration-300 active:scale-95"
          >
            Login
          </button>

          {/* DIVIDER */}
          <div className="flex items-center gap-2 mt-2 before:flex-1 before:h-px before:bg-white/20 after:flex-1 after:h-px after:bg-white/20">
            <span className="text-xs text-white/50">OR</span>
          </div>

          {/* REGISTER LINK */}
          <div className="text-center text-white/70 text-sm">
            Don't have an account?{" "}
            <a
              href="/register"
              className="text-[#6C63FF] hover:text-blue-400 font-semibold transition-colors"
            >
              Create one
            </a>
          </div>
        </form>
      </div>
    </>
  );
}

export default Login;
