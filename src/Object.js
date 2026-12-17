import React from 'react';
const Object=()=>{
    const student=[{Name:"Arun",Age:"20", Course:"CSE"},
                   {Name:"Anu",Age:"20", Course:"ECE"},
                   {Name:"Arjun",Age:"20", Course:"CSE"},
                   {Name:"Sakthi",Age:"20", Course:"IT"},
                   {Name:"Perry",Age:"20", Course:"AIDS"},
                   {Name:"Priya",Age:"20", Course:"BIO"},
                   {Name:"Mathana",Age:"20", Course:"AIML"},
                   {Name:"Guru",Age:"20", Course:"VLSI"},
                   {Name:"Jeeva",Age:"20", Course:"MBA"},
                   {Name:"Devi",Age:"20", Course:"MCA"}]
        
        return(  
            <>
            {student.map((i)=>{
                
                return(
                    <>
                    <button type="submit">Submit</button>
                    {i.Name}<br/>
                    {i.Age}<br/>
                    {i.Course}<br/>
                    <span>   </span><br/>
                    </>
                )
            })}
            </>
        )
        
        
        
}          
export default Object;