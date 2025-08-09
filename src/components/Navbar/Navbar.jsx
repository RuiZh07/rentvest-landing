import React, { useState } from 'react';
import './Navbar.scss';

import logo from '../../assets/company-logo.png';
import cancelIcon from '../../assets/icons/cancel.svg';
import hamburgerIcon from '../../assets/icons/hamburger-menu.svg'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const toggleMenu = () => setMenuOpen(!menuOpen);
    const closeMenu = () => setMenuOpen(false);

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <img src={logo} alt="Rent Vest Logo" />
            </div>

            <button className="navbar-toggle" onClick={toggleMenu}>
                <img src={hamburgerIcon} alt="Hamburger menu icon" />
            </button>

            {/* Overlay */}
            <div 
                className={`navbar-overlay ${menuOpen ? 'active' : ''}`} 
                onClick={closeMenu}
            ></div>

            <div className={`navbar-links ${menuOpen ? 'active': ''}`}>
                <button className="navbar-close" onClick={closeMenu}>
                    <img src={cancelIcon} alt="Close icon" />
                </button>

                <a href="https://www.rentvest.io">About</a>
                <a href="#properties">Find a Property</a>
                <a href="#login">Login</a>
                <button className="navbar-signup">Sign Up</button>
            </div>
        </nav>
    );
};

export default Navbar;