import React from 'react';
import './Login.css'
const Login = () =>{
    return(
        <>
        <center>
            <div className='Login'>

            <h2>Sign in with email</h2>
            <p>Make a database with document to Login</p>
            <form>
                <div className='login-card'>
               <div>✉️<input type="email" placeholder="enter your email"/></div>
                <div>🔎<input type="password" placeholder="enter your password"/></div>
                <a href="#" className='forgot '>Forgot pwd</a>
                <button type="submit">Login</button>
                </div>
            </form>

        </div></center>
        </>
    )
}
export default Login
{/* const [email,setemail]=useState('')
    const [password,setpassword]=useState('')
    const addItem=()=>{
        axios.post('http://localhost:5000/add',{name})
        axios.post('http://localhost:5000/add',{email})
        axios.post('http://localhost:5000/add',{password})
    }
  return (
    <>
    <input onChange={(e)=>setname(e.target.value)} placeholder="name"/><br/>
    <input onChange={(e)=>setemail(e.target.value)} placeholder="email"/><br/>
    <input onChange={(e)=>setpassword(e.target.value)} placeholder="password"/>
    {name}
    {email}
    {password}
    <Button onClick={addItem}>POST</Button>
    </>
  )*/}