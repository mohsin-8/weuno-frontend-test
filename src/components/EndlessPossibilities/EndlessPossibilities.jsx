import React from 'react';
import "./EndlessPossibilities.css";
import { FaArrowRight, FaPlay } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

const EndlessPossibilities = () => {
    return (
        <section className='endless-possibility-sec'>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className='endless-possibility-content'>
                            <h2 className='same-heading'>Mall Of: Endless Possibilities</h2>
                            <p className="para">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>

                            <div className='endless-possibility-video-frame'>
                                <img src="/images/endless-possibility.png" alt='endless-possibility' />
                                <div className='endless-possibility-video-icon'>
                                    <button><FaPlay color='#000' size={25} /></button>
                                </div>
                            </div>
                        </div>
                        <div className='endless-ticket-card'>
                            <div className='endless-ticket-card-content'>
                                <h4>25 SR/GUEST</h4>
                                <h3 className='same-heading'>Get your General Access Ticket</h3>
                                <p className="para">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem <br /> Ipsum has been the industry’s standard dummy text e</p>
                            </div>
                            <div className='endless-ticket-card-link'>
                                <Link to={"/"}><FaArrowRight color='#a1a1a1' size={40} /></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default EndlessPossibilities;