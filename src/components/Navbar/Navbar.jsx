import React from 'react';
import { NavLink } from 'react-router';
import user from "../../assets/user.png"
const Navbar = () => {
    return (
        <nav className='flex justify-between  items-center text-accent'>
            <div className='left_nav'></div>
            <div className='center_nav flex gap-5'>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/about">About</NavLink>
                <NavLink to="/career">Career</NavLink>
            </div>
            <div className='right_nav flex  gap-3.5'>
                <img src={user} alt="" />
                <button className=' bg-primary text-base-200 px-7 font-semi-bold'>Login</button>
            </div>
        </nav>
    );
};

export default Navbar;