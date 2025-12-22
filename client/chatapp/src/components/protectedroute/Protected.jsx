import React, { useEffect, useState } from 'react'
import Login from '../login/Login'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function Protected({ Component }) {
  const [access, setaccess] = useState(null)
  const navigate=useNavigate()
  const [data,setdata]=useState(null)
  async function checkandapply() {
       
    axios.defaults.withCredentials = true
    try {
      const res = await axios.post("http://192.46.209.204:5000/verify")

      if(res.data.data){
        setdata(res.data.data)
      }
      
      if(res.data.verified === true) {
        setaccess(true)
      } else if(res.data.verified === false && res.data.email) {
        // User is logged in but not verified - redirect to verify page
        navigate(`/verify/${res.data.email}`)
        setaccess(false)
      } else {
        // No token or invalid token - redirect to login
        navigate("/login")
        setaccess(false)
      }
    } catch (err) {
      // Error means no valid token - redirect to login
      navigate("/login")
      setaccess(false)
    }
  }
  useEffect(() => {

    checkandapply()
    
  }, [])



  if (access === null) return <h3>Loading...</h3>; // while checking


  return access ? <Component user={data}/> : null

}

export default Protected