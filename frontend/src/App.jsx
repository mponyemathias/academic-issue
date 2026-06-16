import { useState,useEffect } from 'react'
import './App.css'

function App() {
  const [greetData,setGreetData]=useState([])
  const [message,setMessage]=useState('loading ...')
  useEffect(()=>{
    fetch('http://127.0.0.1:8000/api/hello/')
    .then(res=>res.json())
    .then(data=>setMessage(data.message))
    .catch(err=>setMessage('Error: ' + err))

    fetch('http://127.0.0.1:8000/api/greet')
    .then(res=>res.json())
    .then(data=> {
      setGreetData(data)
    } )
    .catch(err=>{
      console.log('Error:',err)
    })

  },[])
  return (
    <div>
      <h1>React + Django Connected !</h1>
      <p>{message}</p>
      {greetData.map((msg,index)=> (
        <div key={index} style={{ border:`1px solid gray`,margin:`10px`,padding:`10px`}}><p><b>Message:</b>{msg.text}</p>
        <p><b>Time:</b>{new Date(msg.created_at).toLocaleString()}</p>
        </div>
      
   ))}
      
    </div>
  )
}
  


export default App