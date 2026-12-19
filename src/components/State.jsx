import React, { useEffect } from 'react'
import { useState } from 'react'

export default function State() {
    // const [state,setstate]=useState(IV)
    const [text,setText]=useState("SHAMITH")
    const[number,setNumber]=useState(0)
    const[isDark,setisDark]=useState(false)
    const addnum=()=>{
        setNumber(number+1)
    }
    const remnum=()=>{
        setNumber(number-1)
    }
    // terrnary operator
//    use useEffect(function,[dependency array])
useEffect(()=>{
console.log("hi this is useEffect")
},[number,isDark])
  return (
    <div style={{backgroundColor: isDark ? 'black' : 'white'}}>
        <p>{text}</p>
        <button onClick={()=>setText("shamith")} >Change it</button>
        <br />
        <button onClick={addnum}>+</button>
        <p>{number}</p>
        <button onClick={remnum}>-</button>
        <button onClick={()=>setisDark(!isDark)}>toggle</button>
        </div>
  )
}
