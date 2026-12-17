import React, { useState,useEffect } from 'react';
import axios from 'axios';
const MongoData = () => {
    const [formData, setFormData] = useState({stud_id:"",name: '',email: '',pass: ''});
    const[form,setForm]=useState([])
    useEffect(() => {
    axios.get("http://localhost:5000/add")
      .then((res) => {setForm(res.data);
      })
      .catch((err) => console.log(err.message));
  }, []);

    console.log(form[0])
    const checkLogin=()=>{
        if(form[0].pass==12345){
            console.log("sucess")
        }
        else{
            console.log("error pass")
        }
      }
    const handleChange = (e) => {
        setFormData({...formData,[e.target.name]: e.target.value})};
        
 
  const addItem = () => {
       axios.post('http://localhost:5000/add',formData ) 

  }
  return (
    <div>
      <center>
      id<input type='number' onChange={handleChange} name="id"/><br />
      name<input name="name" onChange={handleChange}/><br />
      email<input name="email" onChange={handleChange}/><br />
      pass<input name="pass" type="password" onChange={handleChange}/><br />
      status<input name="status" type="text"onChange={handleChange}/>
      <br />
      <button onClick={checkLogin}>post</button>
      </center>
    </div>
  );
};

export default MongoData;