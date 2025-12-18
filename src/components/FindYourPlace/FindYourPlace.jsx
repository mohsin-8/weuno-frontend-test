import React from 'react';
import "./FindYourPlace.css";
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';

const FindYourPlace = () => {
    return (
        <section className='find-your-place-sec'>
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6 col-md-6 col-12">
                        <div className='find-your-place-image'><img src="/images/map.png" alt="map" /></div>
                    </div>
                    <div className="col-lg-6 col-md-6 col-12">
                        <div className='find-your-place-content'>
                            <h3>EXPERIENCE THE GROVES</h3>
                            <h2 className='same-heading'>Find your place</h2>
                            <p className="para">Our interactive map will show you the way to the shops and restaurants that you want to see.</p>

                            <div className='mt-5 d-flex align-items-center'>
                                <Link className='same-btn' to={"/"}>Open the map <FaArrowRight size={20} color='#fff' /></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FindYourPlace;