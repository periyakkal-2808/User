import React from 'react';
import { BrowserRouter, Routes, Route,Link} from "react-router-dom";

import Home_Task from './Task/Home_Task';
import About_Task from './Task/About_Task';
import Login_Task from './Task/Login_Task';
import Project_Task from './Task/Project_Task';
import Skill_Task from './Task/Skill_Task';
import Contact_Task from './Task/Contact_Task';
import Accordion_Task from './Task/Accordion_Task';

function App() {
  return (
    <BrowserRouter>
      <div>
        <h1>My React Website</h1>
        <div>
          <Link to="/Home">Home</Link><br/> 
          <Link to="/Login">Login</Link><br/> 
          <Link to="/about">About</Link> <br/> 
          <Link to="/project">Project</Link><br/> 
          <Link to="/skill">Skill</Link><br/> 
          <Link to="/contact">Contact</Link><br/> 
          <Link to="/accordion">Accordion</Link>
        </div>
        <Routes>
          <Route path="/Home" element={<Home_Task />} />
          <Route path="/About" element={<About_Task />} />
          <Route path="/Login" element={<Login_Task />} />
          <Route path="/Project" element={<Project_Task />} />
          <Route path="/Skill" element={<Skill_Task />} />
          <Route path="/Contact" element={<Contact_Task />} />
          <Route path="/Accordion" element={<Accordion_Task />} />


        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;