import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';
import SocialLogIn from '../SocialLogIn/SocialLogIn';
import FindUsOn from '../FindUs/FindUsOn';
import QZone from '../QZone/Qzone';



const RightAside = () => {
    return (
        <div className='space-y-6'>
          
        <SocialLogIn></SocialLogIn>
        <FindUsOn></FindUsOn>
        <QZone></QZone>
        </div>
    );
};

export default RightAside;