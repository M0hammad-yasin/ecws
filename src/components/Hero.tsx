import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
    // Custom SVG Logo component for sharper visuals
    const Logo = () => (
        <svg className="logo-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 20 H80 V40 H40 V50 H70 V70 H40 V80 H20 V20 Z" fill="url(#grad1)" />
            <path d="M60 20 L90 20 L70 80 L40 80 L60 20 Z" fill="url(#grad2)" opacity="0.8" />
            <defs>
                <linearGradient id="grad1" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00f0ff" />
                    <stop offset="1" stopColor="#7b2cbf" />
                </linearGradient>
                <linearGradient id="grad2" x1="60" y1="20" x2="70" y2="80" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#ffffff" />
                    <stop offset="1" stopColor="#00f0ff" />
                </linearGradient>
            </defs>
        </svg>
    );

    return (
        <div className="hero-container">
            <nav className="navbar">
                <div className="logo-container">
                    <Logo />
                </div>
                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#explore">Explore <span className="dropdown-arrow">▼</span></a></li>
                    <li><a href="#verify">Verify Warranty</a></li>
                    <li><a href="#signup">Signup</a></li>
                    <li><a href="#login">Login</a></li>
                </ul>
            </nav>

            <div className="hero-content">
                <div className="text-section">
                    <h1 className="headline">
                        <span>Giving the best</span>
                        <span>e-commerce</span>
                        <span>experience</span>
                    </h1>
                    <div className="cta-buttons">
                        <a href="#explore" className="btn btn-primary">Explore</a>
                        <a href="#seller" className="btn btn-secondary">Become a Seller</a>
                    </div>
                </div>

                <div className="graphic-section">
                    <div className="light-beam"></div>
                    <div className="hologram-base"></div>

                    <div className="floating-elements">
                        {/* Using simple image placeholders that can be replaced with actual assets */}
                        <div className="product-item backpack" style={{ '--rotation': '-15deg' } as React.CSSProperties}></div>
                        <div className="product-item shoe" style={{ '--rotation': '15deg' } as React.CSSProperties}></div>
                        <div className="product-item hoodie" style={{ '--rotation': '0deg' } as React.CSSProperties}></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
