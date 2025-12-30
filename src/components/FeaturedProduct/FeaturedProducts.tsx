import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
}

const products: Product[] = [
    {
        id: 1,
        name: "Future Neck Rounded T-Shirt",
        price: 239,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1780&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "Full Sleeve Color Block Men Sweatshirt",
        price: 649,
        image: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?q=80&w=1887&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "Sports Sneakers Shoes for Men",
        price: 277,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "Backpack Fizz Bag (Grey)",
        price: 1169,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1887&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Badminton Shoes Men (Yellow)",
        price: 899,
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1964&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Badminton Shoes Men (Yellow)",
        price: 899,
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1964&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "Badminton Shoes Men (Yellow)",
        price: 899,
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1964&auto=format&fit=crop"
    },
];

const FeaturedProducts: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(2); // Start with middle item

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % products.length);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + products.length) % products.length);
    };

    const getStyles = (index: number) => {
        // Calculate distance from active index
        let diff = index - activeIndex;

        // Handle wrap-around distance for correct visuals if we wanted a true circular queue visual
        // But with 5 items, straightforward distance is often cleaner unless we physically reorder DOM.
        // For a simple centered view without reordering DOM:
        // We need to keep the "visible" items centered. 
        // If we want a true infinite carousel feeling without DOM reordering, we need to map indices.
        // Let's stick to the window logic using a safe circular distance.
        const total = products.length;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;

        const absDiff = Math.abs(diff);

        // Items too far away should be hidden or have low opacity
        const isVisible = absDiff <= 2;

        // Parameters for the effect
        const isActive = diff === 0;
        const scale = isActive ? 1 : Math.max(0.4, 1 - absDiff * 0.1);
        const opacity = isActive ? 1 : isVisible ? Math.max(0.7, 1 - absDiff * 0.05) : 0;
        const zIndex = 10 - absDiff;

        // Translate X: Calculate offset from center
        // Center item is at 0. Items to right are positive, left negative.
        // We compress them slightly so they overlap.
        const width = `${250 - absDiff * 8}px`;
        const spacing = absDiff === 1 ? 270 : 250;
        const xOffset = diff * spacing; // Adjust spacing

        return {
            transform: `translateX(${xOffset}px) scale(${scale})`,
            zIndex: zIndex,
            opacity: opacity,
            width: width,
            filter: isActive ? 'blur(0px)' : 'blur(0.7px)',
            visibility: isVisible ? 'visible' : 'hidden', // Hide items wrapped far behind
        } as React.CSSProperties;
    };

    return (
        <section className="relative py-18 px-4 overflow-hidden min-h-[400px] flex flex-col justify-center items-center bg-transparent">
            {/* Background Ambience */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[100px]"></div>
                <div className="absolute bottom-[20%] right-[20%] w-[300px] h-[300px] bg-cyan-600/20 rounded-full blur-[100px]"></div>
            </div>

            <div className="container mx-auto relative z-10 flex flex-col items-center">
                <h2 className="text-4xl md:text-6xl font-black text-center mb-24 uppercase tracking-wider text-white" style={{ fontFamily: '"Orbitron", sans-serif' }}>
                    Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">Products</span>
                </h2>

                {/* Carousel Container */}
                <div className="relative w-full max-w-4xl h-[400px] flex justify-center items-center perspective-[1000px]">
                    {products.map((product, index) => {
                        const styles = getStyles(index);
                        const isActive = index === activeIndex;

                        return (
                            <div
                                key={product.id}
                                className="absolute transition-all duration-500 ease-out origin-center top-0 will-change-transform"
                                style={styles}
                            >
                                {/* Card Body */}
                                <div className={`relative h-[360px] p-[1px] transition-all duration-300 rounded-2xl overflow-hidden ${isActive ? 'shadow-[0_0_20px_rgba(34,211,238,0.3)]' : ''}`}>
                                    {/* Border Gradient */}
                                    <div className={`absolute h-full inset-0 bg-gradient-to-tr from-blue-900 to-purple-900 transition-colors duration-500`}></div>

                                    {/* Inner Content */}
                                    <div className="relative h-full bg-slate-900/90 m-[1px] rounded-2xl flex flex-col overflow-hidden">

                                        {/* Image Area */}
                                        <div className="relative h-[65%] w-full flex items-center justify-center p-4 overflow-hidden group">
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent/10 to-slate-900/80 z-10"></div>
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className={`w-full h-full object-cover rounded-xl shadow-lg transition-transform duration-700 ${isActive ? 'group-hover:scale-110' : ''}`}
                                            />
                                        </div>

                                        {/* Details Area */}
                                        <div className="flex-1 p-5 flex flex-col justify-between relative z-20">
                                            <div>
                                                <h3
                                                    className="text-white font-bold text-lg leading-tight mb-2 line-clamp-2"
                                                    style={{ fontFamily: '"Orbitron", sans-serif' }}
                                                >
                                                    {product.name}
                                                </h3>
                                                <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full mb-3"></div>
                                            </div>

                                            <div className="flex items-center justify-between mt-auto">
                                                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                                                    ${product.price}
                                                </span>
                                                <button
                                                    className={`
                                                        p-2 rounded-full transition-all duration-300 bg-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.5)] hover:bg-cyan-400 hover:scale-105 cursor-pointer
                                                    `}
                                                >
                                                    <ShoppingCart size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Controls */}
                <div className="absolute top-[45%] left-[-10px] ">
                    <button
                        onClick={prevSlide}
                        className="p-2 h-[6rem] rounded-r-3xl bg-gradient-to-r from-cyan-800 to-slate-800 z-10 border border-slate-700 text-white hover:text-blue-800 hover:bg-cyan-500 hover:border-cyan-500 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 group cursor-pointer"
                    >
                        <ChevronLeft />
                    </button></div>
                <div className="absolute top-[45%] right-[-10px] ">
                    <button
                        onClick={nextSlide}
                        className="p-2 h-[6rem] rounded-l-3xl bg-gradient-to-r from-slate-800 to-cyan-800 z-10 border border-slate-700 text-white hover:text-blue-800 hover:bg-cyan-500 hover:border-cyan-500 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all duration-300 group cursor-pointer"
                    >
                        <ChevronRight />
                    </button>
                </div>
            </div>

            {/* <style>{`
                .clip-path-custom {
                    clip-path: polygon(0 15px, 15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%);
                }
                .perspective-[1000px] {
                    perspective: 1000px;
                }
            `}</style> */}
        </section>
    );
};

export default FeaturedProducts;
