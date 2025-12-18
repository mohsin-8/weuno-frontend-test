import { useEffect, useState } from "react";
import "./Navbar.css";
import { Link } from 'react-router-dom';
import { FaXTwitter, FaTiktok, FaBars } from "react-icons/fa6";
import { AiFillInstagram } from "react-icons/ai";
import { FaSnapchatGhost, FaTimes } from "react-icons/fa";
import ReactFlagsSelect from "react-flags-select";

const Navbar = () => {
    const [selected, setSelected] = useState("GB");
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
    }, [mobileOpen]);

    return (
        <div className='main-header'>
            <div className='top-header'>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-6">
                            <div className='top-header-logo'>
                                <Link to={"/"}>
                                    <img src="/images/logo.png" alt="logo" />
                                </Link>
                            </div>
                        </div>

                        <div className="col-6 d-none d-md-block">
                            <div className='top-extra-links'>
                                <ul className='top-extra-links-ul'>
                                    <li><Link to={"/"}><FaTiktok size={20} color='#a1a1a1' /></Link></li>
                                    <li><Link to={"/"}><AiFillInstagram size={20} color='#a1a1a1' /></Link></li>
                                    <li><Link to={"/"}><FaXTwitter size={20} color='#a1a1a1' /></Link></li>
                                    <li><Link to={"/"}><FaSnapchatGhost size={20} color='#a1a1a1' /></Link></li>
                                    <li><Link className='login-btn' to={"/"}>Log in</Link></li>
                                    <li>
                                        <ReactFlagsSelect
                                            countries={["US", "GB", "FR", "DE", "IT"]}
                                            selected={selected}
                                            onSelect={setSelected}
                                        />
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-6 d-md-none text-end">
                            <button
                                className="mobile-toggle"
                                onClick={() => setMobileOpen(true)}
                            >
                                <FaBars size={30} color="#AD8749" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className='header-nav d-none d-md-block'>
                <div className="container">
                    <ul>
                        <li><Link to="/">DINE WITH US</Link></li>
                        <li><Link to="/">PLAN YOUR VISIT</Link></li>
                        <li><Link to="/">EVENTS</Link></li>
                        <li><Link to="/">VIEW GROVES MAP</Link></li>
                        <li><Link to="/">OUR STORY</Link></li>
                        <li><Link to="/">CONTACT US</Link></li>
                    </ul>
                </div>
            </div>

            <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
                <div className="top">
                    <img src="/images/logo.png" alt="logo" />
                    <button className="close-btn" onClick={() => setMobileOpen(false)}>✕</button>
                </div>

                <ul className="mobile-nav-links">
                    <li>DINE WITH US</li>
                    <li>PLAN YOUR VISIT</li>
                    <li>EVENTS</li>
                    <li>VIEW GROVES MAP</li>
                    <li>OUR STORY</li>
                    <li>CONTACT US</li>
                </ul>

                <div className="mobile-lang">
                    <ReactFlagsSelect
                        countries={["US", "GB", "FR", "DE", "IT"]}
                        selected={selected}
                        onSelect={setSelected}
                    />
                </div>

                <div className="mobile-login-main"><Link className="mobile-login" to="/">Log in</Link></div>

                <div className="mobile-socials">
                    <FaTiktok size={20} color='#a1a1a1' />
                    <AiFillInstagram size={20} color='#a1a1a1' />
                    <FaXTwitter size={20} color='#a1a1a1' />
                    <FaSnapchatGhost size={20} color='#a1a1a1' />
                </div>
            </div>

        </div>
    );
};

export default Navbar;