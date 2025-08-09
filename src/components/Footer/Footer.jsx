import React from 'react';
import './Footer.scss';

import logo from '../../assets/company-logo.png';
import linkedinIcon from '../../assets/icons/linkedin.svg';
import emailIcon from '../../assets/icons/email.svg';

const Footer = () => {
    const emailAddress = "info@rentvest.io";
    
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="footer-brand">
                    <img src={logo} alt="Rent Vest logo" className="footer-logo" />
                    <p>
                        A martplace connecting renters with seller-financed rental 
                        and rent-to-own properties, with no agent fees.
                    </p>
                    <div className="footer-socials">
                        <a href="https://www.linkedin.com/">
                            <img src={linkedinIcon} alt="LinkedIn" />
                        </a>
                        <a href={`mailto:${emailAddress}`}>
                            <img src={emailIcon} alt="Email" />
                        </a>
                    </div>
                </div>

                <div className="footer-links">
                    <div>
                        <h4>Company</h4>
                        <a href="https://www.rentvest.io/">About</a>
                        <a href="https://www.linkedin.com/">Careers</a>
                    </div>
                    <div>
                        <h4>How it works</h4>
                        <a href="https://rentnvest.com/docs/welcome">Welcome</a>
                        <a href="https://rentnvest.com/docs/welcome">Help Center</a>
                    </div>
                    <div>
                        <h4>Legal</h4>
                        <a href="https://rentnvest.com/docs/term-of-service">Terms of Service</a>
                        <a href="https://rentnvest.com/docs/privacy-policy">Privacy Policy</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2024 Rent Vest, Inc. Patents Pending</p>
            </div>
        </footer>
    );
};

export default Footer;