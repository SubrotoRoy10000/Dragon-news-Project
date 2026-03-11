import React, { Suspense } from 'react';
import Categroy from '../Categroy';

const LeftAside = () => {
    return (
        <div>
            <Suspense fallback={ <span className="loading loading-bars loading-xs"></span>}>
                 <Categroy></Categroy>
            </Suspense>
          
        </div>
    );
};

export default LeftAside;