import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="about">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h3 className="footer-logo">LUMIÈRE</h3>
                        <p>Experience the art of dining with our modern minimalist approach to gastronomy.</p>
                    </div>

                    <div className="footer-section">
                        <h4>Contact</h4>
                        <p>123 Culinary Avenue</p>
                        <p>New York, NY 10012</p>
                        <p>+1 (555) 123-4567</p>
                        <p>info@lumiere.com</p>
                    </div>

                    <div className="footer-section">
                        <h4>Hours</h4>
                        <p>Mon-Thu: 5pm - 10pm</p>
                        <p>Fri-Sat: 5pm - 11pm</p>
                        <p>Sun: 4pm - 9pm</p>
                    </div>

                    <div className="footer-section">
                        <h4>Follow Us</h4>
                        <div className="social-links">
                            <a href="#">Instagram</a>
                            <a href="#">Facebook</a>
                            <a href="#">Twitter</a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; 2025 Lumière Restaurant. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
