import React from 'react'
const ChildB =({trail})=>{
 return(

            <div style={{border: "1px solid violet",width:"50",height:"50",margin:"10px"}}>
            <h1 style={{color:"green"}}>ChildB</h1>
            <p>Name:{trail.name}</p>
            <p>roll:{trail.roll}</p>
            <p>city:{trail.city}</p>
           
        </div>
    )
}
export default ChildB;