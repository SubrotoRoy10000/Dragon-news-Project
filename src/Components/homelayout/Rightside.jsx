import React from 'react';
import SocialLogin from './SocialLogin';
import FindusOn from './FindusOn';
import QZone from './QZone';

const Rightside = () => {
    return (
        <div className='space-y-5'>
            <SocialLogin></SocialLogin>
            <FindusOn></FindusOn>
            <QZone></QZone>
        </div>
    );
};

export default Rightside;