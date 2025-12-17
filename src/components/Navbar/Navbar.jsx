import React, { useState } from 'react';
import "./Navbar.css";
import { Link } from 'react-router-dom';
import { FaXTwitter, FaTiktok } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";
import { FaSnapchatGhost } from "react-icons/fa";
import ReactFlagsSelect from "react-flags-select";

const Navbar = () => {
    const [selected, setSelected] = useState("GB");

    return (
        <div className='main-header'>
            <div className='top-header'>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className='top-header-logo'>
                                <Link to={"/"}><img src="/images/logo.png" alt="logo" /></Link>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className='top-extra-links'>
                                <ul className='top-extra-links-ul'>
                                    <li><Link to={"/"}><FaTiktok color='#a1a1a1' size={20} /></Link></li>
                                    <li><Link to={"/"}><AiFillInstagram color='#a1a1a1' size={20} /></Link></li>
                                    <li><Link to={"/"}><FaXTwitter color='#a1a1a1' size={20} /></Link></li>
                                    <li><Link to={"/"}><FaSnapchatGhost color='#a1a1a1' size={20} /></Link></li>
                                    <li><Link className='login-btn' to={"/"}>Log in</Link></li>
                                    <li>
                                        <ReactFlagsSelect
                                            countries={["US", "GB", "FR", "DE", "IT"]}
                                            customLabels={{ US: "EN-US", GB: "EN-GB", FR: "FR", DE: "DE", IT: "IT" }}
                                            selected={selected}
                                            onSelect={(code) => setSelected(code)}
                                        />
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='header-nav'>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <ul>
                                <li><Link to={"/"}>DINE WITH US</Link></li>
                                <li><Link to={"/"}>PLAN YOUR VISIT</Link></li>
                                <li><Link to={"/"}>EVENTS</Link></li>
                                <li><Link to={"/"}>VIEW GROVES MAP</Link></li>
                                <li><Link to={"/"}>OUR STORY</Link></li>
                                <li><Link to={"/"}>CONTACT US</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Navbar;