import React from 'react';
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const FindusOn = () => {
    return (
        <div>
            <h2 className='font-semibold mb-3'>Find os on </h2>
            <div className='grid grid-cols-1 '>
                <button className="btn justify-start font-normal"> <FaFacebookF /> Fecbook </button>
                <button className="btn justify-start  font-normal"><FaTwitter />Twitter</button>
                <button className="btn btn-outline justify-start  font-normal"> <FaInstagram />Instragram</button>
            </div>


        </div>
    );
};

export default FindusOn;