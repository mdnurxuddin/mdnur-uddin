import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const trailerRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const cursor = cursorRef.current;
        const trailer = trailerRef.current;
        let mouseX = 0;
        let mouseY = 0;
        let trailerX = 0;
        let trailerY = 0;
        let isHovered = false;

        const onMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Immediate update for main dot
            if (cursor) {
                cursor.style.transform = `translate3d(${mouseX - 8}px, ${mouseY - 8}px, 0)`;
            }

            // Check hover
            const target = e.target;
            const isClickable = target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') ||
                target.closest('a') ||
                target.classList.contains('cursor-pointer');

            isHovered = !!isClickable;
        };

        const animateTrailer = () => {
            // Lerp for trailer
            trailerX += (mouseX - trailerX) * 0.15;
            trailerY += (mouseY - trailerY) * 0.15;

            if (trailer) {
                trailer.style.transform = `translate3d(${trailerX - 16}px, ${trailerY - 16}px, 0) scale(${isHovered ? 1.5 : 1})`;
            }

            requestAnimationFrame(animateTrailer);
        };

        window.addEventListener('mousemove', onMouseMove);
        const animationId = requestAnimationFrame(animateTrailer);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            cancelAnimationFrame(animationId);
        };
    }, []);

    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] hidden md:block mix-blend-difference">
            <div
                ref={cursorRef}
                className={`fixed top-0 left-0 w-4 h-4 bg-white rounded-full transition-transform duration-75 ease-out shadow-[0_0_10px_rgba(255,255,255,0.8)]`}
                style={{ willChange: 'transform' }}
            />
            <div
                ref={trailerRef}
                className={`fixed top-0 left-0 w-8 h-8 border border-white/50 rounded-full transition-all duration-300 ease-out`}
                style={{ willChange: 'transform' }}
            />
        </div>
    );
};

export default CustomCursor;
