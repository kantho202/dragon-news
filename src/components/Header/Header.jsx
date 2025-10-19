import React from 'react';
import logo from "../../assets/logo.png"
import { format } from 'date-fns';
const Header = () => {
    return (
        <div className='text-center my-4 space-y-3'>
           <img src={logo} className='mx-auto' alt="" />
           <p className='text-accent'>Journalism Without Fear or Favour</p>
           <p className='font-semibold text-accent'>{format(new Date(),"EEEE ,MMMM dd ,yyyy	")}</p>
        </div>
    );
};

export default Header;