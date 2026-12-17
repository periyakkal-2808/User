import React from 'react'
import { Link,Routes,Route,Outlet ,useNavigate} from 'react-router-dom'
import About from './About'
function Payment(){
    const navigate = useNavigate();
    return(
        <div>
          payment page
          {/*<Link to="about">About</Link>*/}
          <button onClick={()=>navigate("about")}>Navigate</button>
            this navigate page
          <Outlet/>
        </div>
    );
}
export default Payment;