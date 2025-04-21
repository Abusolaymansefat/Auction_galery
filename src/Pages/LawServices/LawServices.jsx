import React from "react";
import CountUp from "react-countup";
import successimage from "../../assets/success-doctor.png";
import successReview from "../../assets/success-review.png";
import successPatients from '../../assets/success-patients.png';
import successStaffs from '../../assets/success-staffs.png';

const stats = [
  {
    id: 1,
    Image: <img src={successimage} alt="success" className="w-20 mx-auto mb-4" />,
    count: 199,
    suffix: "+",
    title: "Happy Total Lawyers",
  },
  {
    id: 2,
    Image: <img src={successReview} alt="success" className="w-20 mx-auto mb-4" />,
    count: 850,
    suffix: "+",
    title: "Total Reviews",
  },
  {
    id: 3,
    Image: <img src={successPatients} alt="success" className="w-20 mx-auto mb-4" />,
    count: 1500,
    suffix: "+",
    title: "Cases Initiated",
  },
  {
    id: 4,
    Image: <img src={successStaffs} alt="success" className="w-20 mx-auto mb-4" />,
    count: 500,
    suffix: "+",
    title: "Total Staffs",
  },
];

const SuccessSection = () => {
  return (
    <div className="bg-gray-100 mt-10 py-10 px-6 md:px-20 space-y-6">
      <h2 className="text-3xl font-bold text-center text-gray-800">
        We Provide Best Law Services
      </h2>
      <p className="text-lg text-center text-gray-600 max-w-2xl mx-auto">
        Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
        {stats.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition-all duration-300"
          >
            {item.Image}
            <h3 className="text-3xl font-bold text-gray-800">
              <CountUp end={item.count} duration={2.5} />{item.suffix}
            </h3>
            <p className="text-gray-600 mt-2 font-medium">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuccessSection;

