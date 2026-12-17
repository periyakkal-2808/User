import React from 'react'
import { useState } from 'react';


    const Dynamic=()=>{
       const[open,setOpen]=useState(false)
    return(
      <>
      <p className="btn-style" onClick={()=>setOpen(!open)}>...</p>
      {open&&
        <div className="banner">
          <span>Documentation</span>
          <span>Archived Releases</span>
        </div>
      }
      </>
    );
  
}
export default Dynamic