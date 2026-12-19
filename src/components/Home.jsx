import React from 'react'
import{useNavigate}  from "react-router-dom"

export default function Home() {
  const nav = useNavigate();

// const fnNmae=()=>{}
  return (
    <div>my code
      <button onClick={()=>nav("/sham")}>About</button>
      <button onClick={()=>nav("/Ap")}>Product</button>
      <button onClick={()=>nav("/state")}>State</button>
       <button onClick={()=>nav("/form")}>Form</button>
    </div>
  )
}
