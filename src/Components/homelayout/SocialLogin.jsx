import React from 'react';
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
const SocialLogin = () => {
    return (
        <div className=''>
            <h2 className='font-bold mb-3 '>Login With </h2>
            <div className='space-y-2'>
                <button className='btn w-full btn-outline'> <FcGoogle size={25} /> Login With Google</button>
                <button className='btn w-full btn-outline'><FaGithub size={25} />Login With GitHub</button>
            </div>
        </div>
    );
};

export default SocialLogin;