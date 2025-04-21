import React, { Suspense, useEffect, useState,  } from 'react';
import Lawyer from '../../Lawyer/Lawyer';
import {  } from 'react-router';


const Lawyers = ({data}) => {
    const [displyLawyer, setDisplyLawyer] = useState([]);
    const [showAll, setShowAll] = useState(false)
    useEffect (() => {
        console.log(data)
        if(showAll){
            setDisplyLawyer(data)
        }
        else{
            setDisplyLawyer(data.slice(0,6))
        }
    }, [data, showAll])
   
    return (
        <div>
            <h1 className='text-4xl text-center mt-10'>Our Best Lawyers </h1>
            <p className='text-center p-5'>Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-10">
            <Suspense fallback = {<span>loading......</span>}>
            {
                displyLawyer.map((sigleLawyer) => (
                <Lawyer
                    key={sigleLawyer.id}
                    sigleLawyer={sigleLawyer}
                />
    ))
  }
            </Suspense>
            </div>
            <div className='text-center mt-4'>
            <button onClick={() => {
                setShowAll(prv => !prv)
                if(showAll) window.scrollTo(0, 400)

            }} className="mt-4 btn btn-success text-2xl py-4 px-6 text-white rounded-2xl">{showAll ? 'Show Less' : 'Show All'}</button>
            </div>
        </div>
    );
};

export default Lawyers;