import React from 'react';
import bannerImage from '../../assets/banner-img-1.png'

const Banner = () => {
    return (
        <div
        className="hero min-h-screen"
        style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.2)), url(${bannerImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
      >
        <div className="hero-overlay"></div>
        <div className="hero-content text-neutral-content text-center">
          <div className="max-w-lg">
            <h1 className="mb-5 text-4xl font-bold">It avoids subjective claims or exaggeration that might raise red flags legally</h1>
            <p className="mb-5">
            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
            </p>
            <button className="btn btn-success text-2xl px-8 py-6 text-white rounded-2xl hover:bg-green-700">
          Contact Now
        </button>
          </div>
        </div>
      </div>
    );
};

export default Banner;