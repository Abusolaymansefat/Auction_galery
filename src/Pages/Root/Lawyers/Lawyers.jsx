import React, { Suspense,  } from 'react';
import Lawyer from '../../Lawyer/Lawyer';
import {  } from 'react-router';


const Lawyers = ({data}) => {
   
    return (
        <div>
            <h1 className='text-4xl text-center mt-10'>Our Best Lawyers </h1>
            <p className='text-center p-5'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-10">
            <Suspense fallback = {<span>loading......</span>}>
            {
                data.map((sigleLawyer) => (
                <Lawyer
                    key={sigleLawyer.id}
                    sigleLawyer={sigleLawyer}
                />
    ))
  }
            </Suspense>
            </div>
        </div>
    );
};

export default Lawyers;