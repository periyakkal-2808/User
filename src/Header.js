import React from 'react';
function Header(){
    const Ctime=new Date().toLocaleTimeString();
    console.log(Ctime)
    if(Ctime<="3:22:30 pm"){
        console.log("System is offline")
    }
    else{
        console.log("ONLINE")
    }
    return(
    <>
      HEADER REACT
    </>
    );
}
export default Header;