import React from 'react';
import Marquee from 'react-fast-marquee';

const Latest = () => {
    return (
        <div className='flex items-center gap-5 bg-base-200 px-5 py-3'>
            <p className='text-base-100 bg-[#D72050] px-3 py-2'> latest </p>
            <Marquee>
                <p className='font-bold '>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime, alias!</p>
            </Marquee>
        </div>
    );
};

export default Latest; 