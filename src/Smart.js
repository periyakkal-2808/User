import React from 'react'
import { useState } from 'react';
const Smart=()=>{
    const[data,setData]=useState({
        roomName:Living Room,
        temp:24.
        isEchoMode:true

    })
    function handleName(e){
        setData({...data,temp:e.target.value})
        console.log(data)
    }
    return(
        <>
        <div>
            <input type="range" onChange={temp}/>
            <button type="true" onclick={on}/>
        </div>
        <h2>{roomName}</h2>
        <h2>{temp}</h2>
        {on}
        </>
    )
}
export default Smart