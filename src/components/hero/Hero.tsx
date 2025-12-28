import React from 'react';
import './Hero.css';
import GraphicsHero from './GraphicsHero';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Footprints, Shirt, Backpack, Layers } from "lucide-react"

const Hero: React.FC = () => {
    // Custom SVG Logo component for sharper visuals
    const Logo = () => (
        <div >
            <svg
                width="50"
                height="50"
                viewBox="0 0 3759 2263"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M2114.59 2253L2136.59 1461.7L3229.22 15.0283L3749 15.0282L2114.59 2253Z"
                    fill="url(#paint0_linear_538_8801)"
                />
                <path
                    d="M10 10H1432.62V458.98H10V10Z"
                    fill="url(#paint1_linear_538_8801)"
                />
                <path
                    d="M684.643 907.96H1432.62V1356.94H684.643V907.96Z"
                    fill="url(#paint2_linear_538_8801)"
                />
                <path
                    d="M2011.12 2253L1999.65 21.4221L1548.27 18.8349L1559.74 2250.41L2011.12 2253Z"
                    fill="url(#paint3_linear_538_8801)"
                />
                <defs>
                    <linearGradient
                        id="paint0_linear_538_8801"
                        x1="1872.6"
                        y1="167.143"
                        x2="1879.79"
                        y2="2253"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#CD63FF" />
                        <stop offset="1" stopColor="#00D1FF" />
                    </linearGradient>
                    <linearGradient
                        id="paint1_linear_538_8801"
                        x1="1872.6"
                        y1="167.143"
                        x2="1879.79"
                        y2="2253"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#CD63FF" />
                        <stop offset="1" stopColor="#00D1FF" />
                    </linearGradient>
                    <linearGradient
                        id="paint2_linear_538_8801"
                        x1="1872.6"
                        y1="167.143"
                        x2="1879.79"
                        y2="2253"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#CD63FF" />
                        <stop offset="1" stopColor="#00D1FF" />
                    </linearGradient>
                    <linearGradient
                        id="paint3_linear_538_8801"
                        x1="1872.6"
                        y1="167.143"
                        x2="1879.79"
                        y2="2253"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#CD63FF" />
                        <stop offset="1" stopColor="#00D1FF" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
    );

    return (
        <div className="hero-container">
            <nav className="navbar">
                <div className="logo-container">
                    <Logo />
                </div>
                <ul className="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <a href="#explore" className="cursor-pointer flex items-center gap-1">
                                    Explore <span className="dropdown-arrow">▼</span>
                                </a>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="border rounded-md shadow-lg p-1 min-w-[150px]">
                                <DropdownMenuItem className="flex items-center px-2 py-2 text-sm cursor-pointer hover:bg-slate-100 rounded-sm transition-colors duration-200">
                                    <Footprints className="mr-2 h-4 w-4" />
                                    <span>Sneaker</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center px-2 py-2 text-sm cursor-pointer hover:bg-slate-100 rounded-sm transition-colors duration-200">
                                    <Shirt className="mr-2 h-4 w-4" />
                                    <span>Hoodie</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center px-2 py-2 text-sm cursor-pointer hover:bg-slate-100 rounded-sm transition-colors duration-200">
                                    <Backpack className="mr-2 h-4 w-4" />
                                    <span>Backpack</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem className="flex items-center px-2 py-2 text-sm cursor-pointer hover:bg-slate-100 rounded-sm transition-colors duration-200">
                                    <Layers className="mr-2 h-4 w-4" />
                                    <span>T-shirts</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </li>
                    <li><a href="#verify">Verify Warranty</a></li>
                    <li><a href="#signup">Signup</a></li>
                    <li><a href="#login">Login</a></li>
                </ul>
            </nav>

            <div className="hero-content">
                <div className="text-section">
                    <h1 className="headline font-heading">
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
                    <GraphicsHero />
                </div>
            </div>
        </div>
    );
};

export default Hero;
