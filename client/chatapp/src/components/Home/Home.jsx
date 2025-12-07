import React, { useEffect } from 'react'
import { io } from "socket.io-client"
import { GravityStarsBackground } from "../animate-ui/components/backgrounds/gravity-stars"
import "../../../src/index.css"

function Home() {

  const [x, setX] = React.useState(0);  
  const [y, setY] = React.useState(0);
  const [data, setData] = React.useState({ x: 0, y: 0 });
  useEffect(() => {




   const socket = io("http://localhost:5000");
   


    

  

    socket.on("dataofmovment", (data) => {
      
      setData(data);
    })

    window.addEventListener("mousemove", (e) => {

      socket.emit("mousemove", { x: e.clientX, y: e.clientY});
      
    })


  }, [])



  window.addEventListener("mousemove", (e) => {
    setX(e.clientX);
    setY(e.clientY);
  
  })
  return (
    <>
      <GravityStarsBackground starsOpacity={20} points={[{ x,y }, data]} className={"w-full h-screen absolute inset-0 flex items-center justify-center text-white bg-black "}>

        <div className='text-yellow-400'> ChatHome</div>
        
      </GravityStarsBackground>
    </>

  )
}

export default Home