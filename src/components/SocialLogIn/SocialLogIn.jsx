import React from 'react';
import { FaGithub } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

const SocialLogIn = () => {
    return (
        <div>
                <h2 className='text-2xl mt-5 font-bold'>Log In With</h2>
            <button className='btn btn-outline btn-secondary w-full mt-3'><FcGoogle size={23}></FcGoogle> Log in with google</button>
            <button className='btn btn-outline btn-primary w-full mt-3'> <FaGithub size={23}></FaGithub> Log in with GitHub</button>
        </div>
    );
};

export default SocialLogIn;