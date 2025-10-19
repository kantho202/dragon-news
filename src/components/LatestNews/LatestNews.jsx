import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className=' my-4 flex items-center space-x-2.5 bg-base-200 p-3'>
            <p className='bg-secondary px-3 py-2 text-base-200 '>Latest</p>
            <Marquee speed={60} pauseOnHover={true} className='flex gap-4'>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, quae.</p>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, quae.</p>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, quae.</p>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, quae.</p>
                <p className='font-bold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, quae.</p>
            </Marquee>
        </div>
    );
};

export default LatestNews;