import { GravityStarsBackground } from '../animate-ui/components/backgrounds/gravity-stars'
import "@/index.css"
import React, { useEffect, useState } from 'react'
import { InputField } from '../Inputfield';
import toast from 'react-hot-toast';
import axios from 'axios';

function Register() {


  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.password != form.confirm) {
      toast.error("password is not match with confirm password")
      return
    }

    //API CALL IN BACKEND   
    try {
      const res = await axios.post("http://192.46.209.204:5000/register", form)
      console.log(res);

      if (res.data.success == false) {
        toast.error(res.data.message)
      }

      else if (res.data.success == true) toast.success(res.data.message)


    } catch (error) {
      console.log(error);
      toast.error(error)

    }
  };

  // Reusable Input Component

  return (
    <>
      <GravityStarsBackground
        starsOpacity={5}
        glowIntensity={80}
        className="fixed inset-0 w-full h-full bg-black -z-50 text-white"
      />

      <div className="w-full min-h-screen flex justify-center items-center p-4 sm:p-8 lg:py-12">
        <form
          className="backdrop-blur-sm bg-white/4 shadow-2xl rounded-3xl px-6 sm:px-10 py-8 sm:py-10 w-full max-w-lg md:max-w-3xl flex flex-col gap-6 border border-white/12"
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
              Let's Colab
            </h1>
          </div>

          {/* INPUT FIELDS - responsive grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full">
            <div className="md:col-span-1">
              <InputField
                name="name"
                type="text"
                label="Username"
                value={form.name}
                onChange={handleChange}
              />
            </div>

            <div className="md:col-span-1">
              <InputField
                name="email"
                type="email"
                label="Email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="md:col-span-1 relative">
              <InputField
                name="password"
                type={showPassword ? "text" : "password"}
                label="Password"
                value={form.password}
                onChange={handleChange}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className={`${form.password.length==0? 'hidden':'visible'} absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors`}
              >
                {showPassword ? (
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4C7 4 2.73 7.11 1 11.46c1.73 4.35 6 7.54 11 7.54s9.27-3.19 11-7.54C21.27 7.11 17 4 12 4zm0 12c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-7c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" /></svg>

                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M2 3.5 3.5 2l18 18L20 21.5l-2.7-2.7A11.8 11.8 0 0 1 12 19c-7 0-11-7-11-7a21.9 21.9 0 0 1 5.1-5.9L2 3.5z" />
                    <path d="M12 7a5 5 0 0 1 5 5c0 .8-.2 1.6-.5 2.3l-1.5-1.5c.1-.3.2-.5.2-.8a3 3 0 0 0-3-3c-.3 0-.5 0-.8.1L9.6 7.5C10.4 7.2 11.2 7 12 7z" />
                  </svg>


                )}
              </button>
            </div>

            <div className="md:col-span-1 relative">
              <InputField
                name="confirm"
                type={showConfirm ? "text" : "password"}
                label="Confirm Password"
                value={form.confirm}
                onChange={handleChange}
              />
              <button
                
                type="button"
                className={`${form.confirm.length ==0?'hidden':'visible'} absolute  right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors`}

                onClick={() => setShowConfirm(!showConfirm)}

      
                >
                {showConfirm ? (
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 4C7 4 2.73 7.11 1 11.46c1.73 4.35 6 7.54 11 7.54s9.27-3.19 11-7.54C21.27 7.11 17 4 12 4zm0 12c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm0-7c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" /></svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M2 3.5 3.5 2l18 18L20 21.5l-2.7-2.7A11.8 11.8 0 0 1 12 19c-7 0-11-7-11-7a21.9 21.9 0 0 1 5.1-5.9L2 3.5z" />
                    <path d="M12 7a5 5 0 0 1 5 5c0 .8-.2 1.6-.5 2.3l-1.5-1.5c.1-.3.2-.5.2-.8a3 3 0 0 0-3-3c-.3 0-.5 0-.8.1L9.6 7.5C10.4 7.2 11.2 7 12 7z" />
                  </svg>

                )}
              </button>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="mt-2 py-3.5 rounded-xl bg-linear-to-r from-[#6C63FF] to-blue-500 text-white font-semibold text-base shadow-lg shadow-[#6C63FF]/40 hover:shadow-xl hover:shadow-[#6C63FF]/60 hover:scale-105 transition-all duration-300 active:scale-95"
          >
            Create Account
          </button>

          {/* DIVIDER */}
          <div className="flex items-center gap-2 mt-2 before:flex-1 before:h-px before:bg-white/20 after:flex-1 after:h-px after:bg-white/20">
            <span className="text-xs text-white/50">OR</span>
          </div>

          {/* LOGIN LINK */}
          <div className="text-center text-white/70 text-sm">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-[#6C63FF] hover:text-blue-400 font-semibold transition-colors"
            >
              Sign In
            </a>
          </div>
        </form>
      </div>
    </>
  );
}

export default Register;
