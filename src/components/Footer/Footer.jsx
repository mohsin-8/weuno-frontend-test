import React from 'react';
import "./Footer.css";
import { Link } from 'react-router-dom';
import { FaTiktok, FaXTwitter } from 'react-icons/fa6';
import { AiFillInstagram } from 'react-icons/ai';
import { FaSnapchatGhost } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className='footer'>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className='footer-top-content'>
                            <div className="row">
                                <div className="col-lg-8">
                                    <div className='join-us-content'>
                                        <Link to={"/"}><img className='footer-logo-mobile' src="/images/logo.png" alt="Footer Logo" /></Link>
                                        <h2 className='same-heading'>Join us for an <br /> unforgettable experience</h2>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className='join-us-download'>
                                        <h3>Download The Groves App</h3>
                                        <div className='join-us-download-image'>
                                            <Link to={"/"}>
                                                <img src="/images/app-store.png" alt="App Store" />
                                            </Link>
                                            <Link to={"/"}>
                                                <img src="/images/google-play.png" alt="Google Play" />
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="footer-body">
                            <div className="row">
                                <div className="col-lg-4">
                                    <h3>Location</h3>
                                    <ul>
                                        <li><Link to={"/"}>Al-Hizam Park</Link></li>
                                        <li><Link to={"/"}>Al-Semairi, Yanbu Al Bahr 46455</Link></li>
                                        <li><Link to={"/"}>Riyadh Saudi Arabia</Link></li>
                                    </ul>
                                </div>
                                <div className="col-lg-4">
                                    <h3>Working Hours</h3>
                                    <ul>
                                        <li>Sun until Thurs: 4:00PM</li>
                                        <li>Fri & Sat: 2:30PM</li>
                                    </ul>
                                    <ul>
                                        <li>Gates Close at:</li>
                                        <li>Sat until Wed: 12:00AM</li>
                                        <li>Thu & Fri: 12:30AM</li>
                                    </ul>
                                </div>
                                <div className="col-lg-4">
                                    <h3>Guest Service Call</h3>
                                    <ul>
                                        <li><Link to={"mailto:cc@thegroves-sa.com"}>cc@thegroves-sa.com</Link></li>
                                        <li><Link to={"tel:920001672"}>920001672</Link></li>
                                    </ul>
                                    <ul>
                                        <li><Link to={"tel:+966556631309"}>+966 55 663 1309</Link></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="footer-bottom">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className='footer-logo-social'>
                                        <div className="row align-items-end">
                                            <div className="col-lg-6 col-md-6">
                                                <Link to={"/"}><img src="/images/logo.png" alt="Footer Logo" /></Link>
                                            </div>
                                            <div className="col-lg-6 col-md-6">
                                                <ul className='top-extra-links-ul'>
                                                    <li><Link to={"/"}><FaTiktok color='#a1a1a1' size={30} /></Link></li>
                                                    <li><Link to={"/"}><AiFillInstagram color='#a1a1a1' size={30} /></Link></li>
                                                    <li><Link to={"/"}><FaXTwitter color='#a1a1a1' size={30} /></Link></li>
                                                    <li><Link to={"/"}><FaSnapchatGhost color='#a1a1a1' size={30} /></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='footer-terms'>
                                    <div className="row align-items-center">
                                            <div className="col-lg-8 col-md-8">
                                                <ul className='terms-ul'>
                                                    <li><Link to={"/"}>Terms & Conditions</Link></li>
                                                    <li><Link to={"/"}>Privacy Policy</Link></li>
                                                    <li>©2025 The Groves for Entertainment</li>
                                                </ul>
                                            </div>
                                            <div className="col-lg-4 col-md-4">
                                                <ul className='payment-card-listing'>
                                                    <li><img src="/images/visa.png" alt="visa" /></li>
                                                    <li><img src="/images/mastercard.png" alt="mastercard" /></li>
                                                    <li><img src="/images/american-express.png" alt="american-express" /></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;