import React, { useEffect, useState } from 'react'
import Login from '../login/Login'
import axios from 'axios'

function Protected({ Component }) {
  const [access, setaccess] = useState(null)


  async function checkandapply() {
    axios.defaults.withCredentials = true
    const res = await axios.post("http://localhost:5000/verify")

    let status = (res.data);
    

    status.verified == true ? setaccess(true) : setaccess(false)


  }
  useEffect(() => {

    checkandapply()
  }, [])


  if (access === null) return <h3>Loading...</h3>; // while checking


  return access?<Component/>:<Login/>

}

export default Protected