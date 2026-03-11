import React, { use } from 'react';
import { NavLink } from 'react-router';


const categoryPromise = fetch('/public/categories.json')
    .then((res) => res.json());

const Categroy = () => {

    const categories = use(categoryPromise);

    return (
        <div>
            <h2 className='font-bold '>All Category</h2>
            <div className='grid grid-cols-1 mt-4 gap-3'>
                {
                    categories.map((category) => (
                        <NavLink
                            to={`/category/${category.id}`}
                            key={category.id}
                            className='btn border-0 bg-base-100 font-semibold'>

                            {category.name}

                        </NavLink>
                    ))
                }
            </div>
        </div>
    );
};

export default Categroy;