import React, { useState } from 'react'
import { NavLink } from "react-router-dom"

const Navbar = () => {
  const[active1, setActive1] = useState(true);
  const[active2, setActive2] = useState(false);
  const[active3, setActive3] = useState(false);
  const[active4, setActive4] = useState(false);

  function buttonClick(button){
    if(button == 1){
      setActive1(true);
      setActive2(false);
      setActive3(false);
      setActive4(false);
    }else if(button == 2){
      setActive1(false);
      setActive2(true);
      setActive3(false);
      setActive4(false);
    }else if(button == 3){
      setActive1(false);
      setActive2(false);
      setActive3(true);
      setActive4(false); 
    }else if(button == 4){
      setActive1(false);
      setActive2(false);
      setActive3(false);
      setActive4(true);
    }
  }

  return (
    <div className='navbarContainer '>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" />
      <nav className='bg-[#1E1E1E] h-15 left-1/2 transform -translate-x-1/2 w-[58%] min-w-100 max-w-100 flex gap-3 justify-center items-center fixed bottom-3 rounded-xl'>
        <NavLink to={"/"}>
          <div className={`navButtons ${active1?"bg-[#2c2c2c]" : ""}`} onClick={()=>buttonClick(1)}>
            <i className="fa-solid fa-clock"></i>
            <div className='buttonText'>Clocks</div>
          </div>
        </NavLink>
        <NavLink to={"/FindDifference"}>
          <div className={`navButtons ${active2?"bg-[#2c2c2c]" : ""}`} onClick={()=>buttonClick(2)}>
            <i className="fa-solid fa-plus-minus"></i>
            <div className='buttonText'>Difference</div>
          </div>
        </NavLink>
        <NavLink to={"/TimeFinder"}>
          <div className={`navButtons ${active3?"bg-[#2c2c2c]" : ""}`} onClick={()=>buttonClick(3)}>
            <i className="fa-solid fa-arrow-right-arrow-left"></i>
            <div className='buttonText'>Convert</div>
          </div>
        </NavLink>
        <NavLink to={"/MeetingReminder"}>
          <div className={`navButtons ${active4?"bg-[#2c2c2c]" : ""}`} onClick={()=>buttonClick(4)}>
            <i className="fa-solid fa-alarm-clock"></i>
            <div className='buttonText'>Alarm</div>
          </div>
        </NavLink>
      </nav>
    </div>
  )
}

export default Navbar
