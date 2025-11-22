import React from 'react';
import './Hero.css';
import heroImage from '../assets/img/hero.png';

const Hero = () => {
    return (
        <section className="hero" id="home" style={{ backgroundImage: `url(${heroImage})` }}>
            <div className="hero-overlay"></div>
            <div className="hero-content container">
                <h1 className="hero-title">Experience the<br />Art of Dining</h1>
                <p className="hero-subtitle">Modern cuisine in a minimalist setting.</p>
                <div className="hero-buttons">
                    <a href="#reservations" className="btn btn-primary">Reserve a Table</a>
                    <a href="#menu" className="btn btn-outline">View Menu</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
