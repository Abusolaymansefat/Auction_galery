import React from 'react';

const Lawyer = ({ sigleLawyer }) => {
    const {
        lawyerName,
        specialization,
        yearsExperience,
        image,
        lawyerLicense,
        availability,
        
    } = sigleLawyer || {};

    return (
        <div>
            <div className="w-96 flex  bg-white shadow-md rounded-lg overflow-hidden border">
            <img  src={image} alt={lawyerName} className="w-32 object-cover p-5" />
            <div className="p-4 ">
                <div className='flex gap-4'>
                <p className="text-sm text-green-400"> {availability}</p>
                <p className="text-sm text-[#176AE5] mb-1">{yearsExperience} Years Experience</p>
                </div>
                <h2 className="text-2xl font-bold mb-2">{lawyerName}</h2>
                <p className="text-xl text-gray-600 mb-1">{specialization}</p>
                
                <p className="text-sm"> ©License No:{lawyerLicense}</p>
                
                <button className="mt-4 w-full btn text-[#176AE5] rounded-2xl">View Details</button>
            </div>
            
        </div>
        
        </div>
    );
};

export default Lawyer;

