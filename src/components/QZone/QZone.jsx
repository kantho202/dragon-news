import React from 'react';
import swimming from '../../assets/swimming.png'
import classRoom from '../../assets/class.png'
import  playGround from '../../assets/playground.png'
const QZone = () => {
    return (
        <div className='space-y-5 bg-base-300 p-6 rounded-[10px]'>
              <h1 className='font-bold text-2xl '>Q-Zone</h1>
            <img src={swimming} alt="" />
            <img src={classRoom} alt="" />
            <img src={playGround} alt="" />
        </div>
    );
};

export default QZone;