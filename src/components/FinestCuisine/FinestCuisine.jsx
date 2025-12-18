import React from 'react';
import "./FinestCuisine.css";
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';

const FinestCuisine = () => {
    return (
        <section className='finest-cuisine-sec'>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className='finest-cuisine-content'>
                            <h2 className='same-heading'>Experience the Finest Cuisine</h2>
                            <p className="para">
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                            </p>
                        </div>
                        <div className='finest-cuise-boxes'>
                            <div className="row">
                                <div className="col-lg-6 col-md-6 col-12">
                                    <Link to={"/"}>
                                        <div className='finest-cuise-box'>
                                            <img src="/images/vida-vera.png" alt="vida-vera" />
                                            <div className='finest-cuise-box-content'>
                                                <div>
                                                    <h3 className="same-heading">Vida Vera</h3>
                                                    <p className="para">100 SR PER GUEST</p>
                                                </div>
                                                <FaArrowRight color='#a1a1a1' size={40} />
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                                <div className="col-lg-6 col-md-6 col-12">
                                    <Link to={"/"}>
                                        <div className='finest-cuise-box'>
                                            <img src="/images/zama-zulu.png" alt="vida-vera" />
                                            <div className='finest-cuise-box-content'>
                                                <div>
                                                    <h3 className="same-heading">Zama Zulu</h3>
                                                    <p className="para">100 SR PER GUEST</p>
                                                </div>
                                                <FaArrowRight color='#a1a1a1' size={40} />
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                                <div className="col-lg-6 col-md-6 col-12">
                                    <Link to={"/"}>
                                        <div className='finest-cuise-box'>
                                            <img src="/images/khawaja-yanni.png" alt="vida-vera" />
                                            <div className='finest-cuise-box-content'>
                                                <div>
                                                    <h3 className="same-heading">Khawaja Yanni</h3>
                                                    <p className="para">100 SR PER GUEST</p>
                                                </div>
                                                <FaArrowRight color='#a1a1a1' size={40} />
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                                <div className="col-lg-6 col-md-6 col-12">
                                    <Link to={"/"}>
                                        <div className='finest-cuise-box'>
                                            <img src="/images/yamagata.png" alt="vida-vera" />
                                            <div className='finest-cuise-box-content'>
                                                <div>
                                                    <h3 className="same-heading">Yamagata</h3>
                                                    <p className="para">100 SR PER GUEST</p>
                                                </div>
                                                <FaArrowRight color='#a1a1a1' size={40} />
                                            </div>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FinestCuisine;