import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const FindUsOn = () => {
    return (
        <div>
            <h2 className='font-bold text-2xl mb-3'>Find on Us</h2>
            <div className="join join-vertical text-accent w-full flex justify-start">
                <button className="btn join-item flex justify-start text-accent "> <FaFacebook></FaFacebook> Facebook</button>
                <button className="btn join-item flex justify-start text-accent"><FaTwitter></FaTwitter> Twitter</button>
                <button className="btn join-item flex justify-start text-accent"> <FaInstagram></FaInstagram> Instagram</button>
            </div>
        </div>
    );
};

export default FindUsOn;