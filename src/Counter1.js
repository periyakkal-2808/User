import {React,useState,useEffect} from 'react'

const Counter=()=>{
    const [count,setCount]=useState(0)

    const btn={
    padding:"15px",
    borderRadius:"10px",
    backgroundColor:"#ef1010",
    color:"white",
    border:"none",
    margin:"5px", 
    cursor:"pointer"
    }
    const but={
    padding:"15px",
    borderRadius:"10px",
    backgroundColor:"#10ef74",
    color:"white",
    border:"none",
    margin:"5px", 
    cursor:"pointer"
    }
    
    //useEffect(()=>{
        //document.title="counter";
    //})
    //useEffect(()=>{
        //console.log("pressed")},[count])
    //useEffect(()=>{
       // setCount(42)})
    function timeout(){
        setTimeout(()=>{
            console.log("test")
        },1000);
    }
    function timeout(){
        setTimeout(()=>{
            console.log("interval")
        },1000);
    }
    return (
     <div style={{textAlign:"center"}}>
       <h1> Counter:{count}</h1>
       <button style={but} onClick={()=>setCount(count+1)}>Increment</button>
        <button style={btn} onClick={()=>setCount(count-1)}>Decrement</button>
        <button style={but}onClick={()=>setCount(0)}>Reset</button>
        <button onClick={timeout}>time</button>
        </div>
  )
}

export default Counter