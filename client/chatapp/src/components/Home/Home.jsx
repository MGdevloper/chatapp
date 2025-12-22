import React, { useEffect, useMemo, useState } from 'react'
import { io } from "socket.io-client"
import { GravityStarsBackground } from "../animate-ui/components/backgrounds/gravity-stars"
import Navbar from "../Navbar/Navbar"
import "../../../src/index.css"
import "./home.css"
import toast from 'react-hot-toast'

function Home({ user }) {

  const [x, setX] = React.useState(0);
  const [y, setY] = React.useState(0);
  const [data, setData] = React.useState({ x: 0, y: 0 });
  const [online, setonline] = useState(0);
  const [room, setroom] = useState("")
  const [roomid, setroomid] = useState("")
  const [socket, setsocket] = useState(null)
  const [roomactevate, setroomactivet] = useState(false)
  const [joinedroom, setjoinedroom] = useState("")
  const [joinedusers, setjoinedusers] = useState([])
  const [messages, setMessages] = useState([])
  // Dummy chat messages for UI preview
  const [chatMessages, setChatMessages] = useState([

  ]);

  // useEffect(() => {
  //   console.log("joinedusers:", joinedusers);
  //   console.log("room:", room);
  //   console.log("roomactevate:", roomactevate);
  //   console.log("joinedroom:", joinedroom);
  //   console.log("roomid:", roomid);

  // }, [joinedusers, room, roomactevate, joinedroom, roomid])


  function createroom() {


    socket.emit("create-room", { user: user, room: room })



  }

  function sendmessage() {
    const now = new Date();

    const date = now.toLocaleDateString("en-IN");
    const time = now.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });

    let data = {
      room: joinedroom,
      message: messages,
      username: user.username,
      time: date + " " + time
    }

    socket.emit("message-send", data)


  }
  function joinroom() {

    socket.emit("join-room", { user: user, room: roomid })
  }


  function destroyroom() {

    socket.emit("room-destroy", room)
  }

  function leaveroom() {
    socket.emit("leave-room", { id: socket.id, room: joinedroom, username: user.username })
    setMessages([]) // Clear messages when leaving room
  }



  // Scroll to bottom when new messages arrive

  useEffect(() => {

    const socket = io("http://192.46.209.204:5000")

    setsocket(socket)



    // socket.on("dataofmovment", (data) => {

    //   setData(data);
    // })


    socket.on("room-created", (d) => {

      setroomactivet(true);

    })

    socket.on("only-one-room-error", (d) => {
      toast.error("you can only create one room")

    })
    socket.on("change", (d) => {
      console.log(d);
      setonline(d);

    })

    socket.on("room-destroyed", (d) => {

      toast.success(`room ${d} destroyed `)

      setjoinedusers([])
      setjoinedroom("")
      setroomactivet(false)
      setroom("")
      setMessages([]) // Clear messages when room is destroyed
      setChatMessages([])
    })

    socket.on("room-destroyed-by-owner", (d) => {

      toast.success(`room ${d} destroyed `)

      setjoinedusers([])
      setjoinedroom("")
      setChatMessages([])
    })


    socket.on("roomjoined", (data) => {


      setjoinedroom(data.room)

      setjoinedusers(data.users)
      setMessages([]) // Clear messages when joining a new room
      // {room:data.room,username:data.user.username,email:data.user.email}


    })
    socket.on("no-room-found", (id) => {

      toast.error("no room found:" + id)
    })

    socket.on("userremoved-success", (d) => {

      setjoinedroom("")
      setjoinedusers([])
      setroomactivet("")
      setroom("")
      setroomid("")
      setMessages([]) // Clear messages when user is removed
    })

    socket.on("user-leaved", (d) => {


      toast.success(d.userremoved + " leaved room")
      setjoinedusers(d.newuser)

    })

    socket.on("room-already-exist", (d) => {
      toast.success(d + " already exist", { position: "top-center" })
    })

    // Chat message listener
    socket.on("message", (d) => {
      console.log(d);
      setChatMessages(d)

    })

    // window.addEventListener("mousemove", (e) => {


    //   socket.emit("mousemove", { x: e.clientX, y: e.clientY });

    // })



    return () => {
      socket.disconnect();
      destroyroom();
    }




  }, [])



  window.addEventListener("mousemove", (e) => {
    setX(e.clientX);
    setY(e.clientY);

  })
  return (
    <>
      <div className='w-full min-h-screen overflow-y-auto scroller'>

        <GravityStarsBackground starsOpacity={20} points={[{ x, y }, data]} className={"-z-30 w-full absolute inset-0 flex items-center justify-center text-white bg-black "} />

        <div className='h-[72px] '>

          <Navbar userName={user?.username} />
        </div>


        {/* Online Users Display */}
        <div className='cards-container pt-6 px-4'>
          <div className='online-status-card '>
            {/* Pulse indicator */}
            <div className='online-pulse'></div>

            {/* Status content */}
            <div className='online-content'>
              <div className='online-header'>
                <svg className='online-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                  <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'></path>
                </svg>
                <span className='online-label'>Online Now</span>
              </div>

              <div className='online-count'>{online}</div>

              <p className='online-subtitle'>
                {online === 1 ? 'user is online' : 'users are online'}
              </p>
            </div>

            {/* Decorative elements */}
            <div className='online-glow'></div>
          </div>

          {
            !joinedroom ?
              <div className='room-card-wrapper'>
                <div className='room-card'>


                  <h3 className='room-title'>Create or Join a Room</h3>

                  {

                    roomactevate == false ?
                      <div className='room-section'>
                        <input
                          className='room-input'
                          placeholder='Room name'
                          onChange={(e) => setroom(e.target.value)}
                          value={room}
                        />
                        <button onClick={createroom} className='room-btn create'>
                          create
                        </button>
                      </div>
                      :

                      <div className='room-active-card online-status-card'>
                        <div className='online-pulse' />
                        <div className='online-content' style={{ alignItems: 'flex-start' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <svg className='online-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                              <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'></path>
                            </svg>
                            <span className='online-label'>Room Active</span>
                          </div>

                          <div className='online-count room-active-name' style={{ textAlign: 'left' }}>{room || 'Unnamed Room'}</div>

                          <div className='room-actions' style={{ width: '100%' }}>
                            <button type='button' onClick={destroyroom} className='room-btn join' aria-label='Leave room (UI only)'>destroy</button>
                          </div>
                        </div>

                        <div className='online-glow' />
                      </div>
                  }
                  {!joinedroom && (
                    <>
                      <div className='room-divider'>or</div>

                      <div className='room-section'>
                        <input
                          className='room-input'
                          placeholder='Enter room code'
                          onChange={(e) => setroomid(e.target.value)}
                          value={roomid}
                        />
                        <button onClick={joinroom} className='room-btn join'>
                          join
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div> : roomactevate ?

                <div className='room-active-card online-status-card'>
                  <div className='online-pulse' />
                  <div className='online-content' style={{ alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <svg className='online-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                        <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'></path>
                      </svg>
                      <span className='online-label'>Room Active</span>
                    </div>

                    <div className='online-count room-active-name' style={{ textAlign: 'left' }}>{room || 'Unnamed Room'}</div>

                    <div className='room-actions' style={{ width: '100%' }}>
                      <button type='button' onClick={destroyroom} className='room-btn join' aria-label='Leave room (UI only)'>destroy</button>
                    </div>
                  </div>

                  <div className='online-glow' />
                </div> : null
          }
        </div>

        {/* Joined Room Display */}
        {joinedroom && (
          <div className='w-full flex justify-center px-4 mt-8'>
            <div className='room-joined-card online-status-card'>
              <div className='online-pulse' />
              <div className='online-content' style={{ alignItems: 'flex-start', gap: '1.25rem' }}>
                {/* Room header */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                    <svg className='online-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                      <path d='M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'></path>
                    </svg>
                    <span className='online-label'>Joined Room</span>
                  </div>
                  <div className='online-count room-joined-name' style={{ textAlign: 'left', marginTop: '0.25rem' }}>
                    {joinedroom || 'Room'}
                  </div>
                </div>

                {/* Room info */}
                <div className='room-info' style={{ width: '100%' }}>
                  <p className='online-subtitle' style={{ marginBottom: '0.75rem' }}>Active Users in Room</p>

                  <div className='room-users-list'>
                    {
                      joinedusers.length == 0
                        ? (
                          <div key={joinedusers.email} className='room-user-item'>
                            <div className='user-avatar'>{(joinedusers.username).substring(0, 2)}</div>
                            <div className='user-info'>
                              <div className='user-name'>{joinedusers.username}</div>
                            </div>
                          </div>
                        )
                        : joinedusers.map((user) => (
                          <div key={user.email} className='room-user-item'>
                            <div className='user-avatar'>{(user.username).substring(0, 2)}</div>
                            <div className='user-info'>
                              <div className='user-name'>{user.username}</div>
                            </div>
                          </div>
                        ))
                    }
                  </div>
                </div>

                {/* Action button */}
                <div className='room-actions' style={{ width: '100%' }}>
                  <button onClick={roomactevate ? destroyroom : leaveroom} type='button' className='room-btn join' aria-label='Leave room'>Leave Room</button>
                </div>
              </div>
              <div className='online-glow' />
            </div>
          </div>
        )}

        {
          joinedroom &&
          <div className='chat-area w-full flex justify-center px-4 mt-6'>
            <div className='chat-card'>
              <div className='chat-messages'>
                {chatMessages.length === 0 ? (
                  <div className='no-messages'>No messages yet.</div>
                ) : (
                  chatMessages.map((msg) => (
                    <>
                    {/* {console.log("check:",msg.username,user.username)} */}
                      <div
                        key={msg.date + Math.random()}
                        className={`message-bubble ${msg.username === user.username ? 'own-message' : 'other-message'}`}
                        >
                        {console.log("check:",msg.username,user.username)}
                        <div className='bubble-header'>
                          <span className='bubble-avatar'>{String(msg.username).substring(0, 2).toUpperCase()}</span>
                          <span className='bubble-user'>{msg.username}</span>
                        </div>
                        <div className='bubble-text'>{msg.message}</div>
                        <div className='bubble-date'>{msg.date || msg.time}</div>
                      </div>
                    </>
                  ))
                )}
              </div>
              <div className='chat-input-bar'>
                <input
                  onChange={(e) => {
                    setMessages(e.target.value)
                  }}
                  type='text'
                  className='chat-input'
                  placeholder='Type your message...'
                />
                <button onClick={sendmessage} className='chat-send-btn'>

                  Send

                </button>
              </div>
            </div>
          </div>
        }

      </div>

    </>
  )
}

export default Home