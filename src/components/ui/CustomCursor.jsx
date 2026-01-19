import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        const updateMousePosition = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });

            // Check if hovering over clickable elements
            const target = e.target;
            const isClickable = target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') ||
                target.closest('a') ||
                target.classList.contains('cursor-pointer');
            setIsHovered(!!isClickable);
        };

        window.addEventListener('mousemove', updateMousePosition);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
        };
    }, []);

    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999] hidden md:block">
            <motion.div
                className={`fixed top-0 left-0 w-4 h-4 rounded-full mix-blend-difference bg-white`}
                animate={{
                    x: mousePosition.x - (isHovered ? 16 : 0),
                    y: mousePosition.y - (isHovered ? 16 : 0),
                    width: isHovered ? 32 : 16,
                    height: isHovered ? 32 : 16,
                }}
                transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 28,
                }}
                style={{
                    boxShadow: "0 0 10px rgba(0, 255, 255, 0.5)"
                }}
            />
            <motion.div
                className="fixed top-0 left-0 w-8 h-8 border border-sapphire rounded-full opacity-50"
                animate={{
                    x: mousePosition.x - 16,
                    y: mousePosition.y - 16,
                    scale: isHovered ? 1.5 : 1,
                }}
                transition={{
                    type: "spring",
                    stiffness: 250,
                    damping: 20,
                }}
            />
        </div>
    );
};

export default CustomCursor;
