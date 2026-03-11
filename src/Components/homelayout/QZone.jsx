import React from 'react';
import pick1 from '.././../assets/swimming.png'
import pick2 from '../../assets/playground.png'
import pick3 from '../../assets/class.png'

const QZone = () => {
    return (
        <div>
            <div className="bg-base-200 p-5 rounded-lg space-y-5">

                <h2 className=" text-xl font-bold">Q-Zone</h2>

                {/* Card 1 */}
                <div className=" p-4 rounded-lg shadow-lg ">
                    <img
                        src={pick1}
                        alt="swimming"
                        className="rounded-md"
                    />
                    <h3 className="text-center mt-3 font-semibold text-lg">
                        Swimming
                    </h3>
                </div>

                {/* Card 2 */}
                <div className="p-4 rounded-lg shadow-lg ">
                    <img
                        src={pick2}
                        alt="class"
                        className="rounded-md"
                    />
                    <h3 className="text-center mt-3 font-semibold text-lg">
                        Class
                    </h3>
                </div>

                {/* Card 3 */}
                <div className=" p-4 rounded-lg shadow-lg ">
                    <img
                        src={pick3}
                        alt="playground"
                        className="rounded-md"
                    />
                    <h3 className="text-center mt-3 font-semibold text-lg">
                        Playground
                    </h3>
                </div>

            </div>
        </div>
    );
};

export default QZone;