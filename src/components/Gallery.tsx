import { Section } from './Section';
import { motion } from 'framer-motion';
import img1 from '../assets/nature-1.jpg';
import img2 from '../assets/nature-2.jpg';
import img3 from '../assets/nature-3.jpg';
import img4 from '../assets/nature-4.jpg';
import img5 from '../assets/nature-5.jpg';
import img6 from '../assets/nature-6.jpg';
import img7 from '../assets/nature-7.jpg';
import img8 from '../assets/me-1.jpg';
import img9 from '../assets/me-2.jpg';
import img10 from '../assets/me-3.jpg';
import img11 from '../assets/me-4.jpg';
import img12 from '../assets/me-5.jpg';
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const photos = [
    { src: img1, alt: "Nature", orientation: "landscape" }, // 1280x960
    { src: img2, alt: "Nature", orientation: "landscape" }, // 1280x960
    { src: img3, alt: "Nature", orientation: "portrait" }, // 720x1280
    { src: img4, alt: "Nature", orientation: "portrait" }, // 960x1280
    { src: img5, alt: "Nature", orientation: "portrait" }, // 960x1280
    { src: img6, alt: "Nature", orientation: "portrait" }, // 960x1280
    { src: img7, alt: "Nature", orientation: "landscape" }, // 1280x720
    { src: img8, alt: "Me", orientation: "portrait" }, // 960x1280
    { src: img9, alt: "Me", orientation: "portrait" }, // 721x1280
    { src: img10, alt: "Me", orientation: "portrait" }, // 720x1280
    { src: img11, alt: "Me", orientation: "portrait" }, // 720x1280
    { src: img12, alt: "Me", orientation: "landscape" }, // 1280x720
];

export function Gallery() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % photos.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
    };

    const getSlideStyles = (index: number) => {
        // Calculate distance from current index handling wrap-around
        let diff = (index - currentIndex) % photos.length;
        if (diff < 0) diff += photos.length;

        // Normalize diff to be centered around 0
        // e.g. for length 5: 0, 1, 2, -2, -1
        if (diff > photos.length / 2) diff -= photos.length;

        const isPortrait = photos[index].orientation === 'portrait';
        const aspectRatio = isPortrait ? 'aspect-[3/4]' : 'aspect-[16/9]';
        const width = isPortrait ? 'md:w-[40%]' : 'md:w-[60%]';

        const baseClass = `absolute w-[70%] ${width} ${aspectRatio} rounded-2xl overflow-hidden bg-slate-950/30 backdrop-blur-2xl border border-white/10 shadow-2xl cursor-pointer`;

        if (diff === 0) {
            return {
                x: 0,
                scale: 1,
                opacity: 1,
                zIndex: 10,
                rotateY: 0,
                className: baseClass
            };
        } else if (diff === 1) {
            return {
                x: 260,
                scale: 0.85,
                opacity: 0.7,
                zIndex: 5,
                rotateY: -10,
                className: baseClass
            };
        } else if (diff === -1) {
            return {
                x: -260,
                scale: 0.85,
                opacity: 0.7,
                zIndex: 5,
                rotateY: 10,
                className: baseClass
            };
        } else if (diff > 1) {
            // Far right - hide it
            return {
                x: 500,
                scale: 0.5,
                opacity: 0,
                zIndex: 0,
                rotateY: -20,
                className: baseClass
            };
        } else {
            // Far left (diff < -1) - hide it
            return {
                x: -500,
                scale: 0.5,
                opacity: 0,
                zIndex: 0,
                rotateY: 20,
                className: baseClass
            };
        }
    };

    return (
        <Section id="gallery" title="Gallery" className="overflow-hidden">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-2 justify-center">
                <Camera className="text-devops-secondary" />
                <span>Recent Clicks</span>
            </h3>

            <div className="relative w-full max-w-5xl mx-auto h-[500px] flex items-center justify-center perspective-1000">
                {photos.map((photo, index) => {
                    const styles = getSlideStyles(index);
                    // Extract className from styles to apply it to the element
                    const { className, ...animationStyles } = styles;

                    return (
                        <motion.div
                            key={index}
                            initial={false}
                            animate={animationStyles}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 30
                            }}
                            className={className}
                            onClick={() => setCurrentIndex(index)}
                        >
                            <img
                                src={photo.src}
                                alt={photo.alt}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                            <div className="absolute bottom-4 left-4 right-4 text-center">
                                <h4 className="font-bold text-white text-sm md:text-base">{photo.alt}</h4>
                            </div>
                        </motion.div>
                    );
                })}

                {/* Navigation Buttons */}
                <button
                    onClick={prevSlide}
                    className="absolute left-4 md:left-10 z-20 p-3 rounded-full bg-slate-900/80 hover:bg-devops-primary text-white border border-slate-700 transition-colors"
                >
                    <ChevronLeft size={24} />
                </button>

                <button
                    onClick={nextSlide}
                    className="absolute right-4 md:right-10 z-20 p-3 rounded-full bg-slate-900/80 hover:bg-devops-primary text-white border border-slate-700 transition-colors"
                >
                    <ChevronRight size={24} />
                </button>
            </div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-8">
                {photos.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-devops-primary w-6' : 'bg-slate-700 hover:bg-slate-500'}`}
                    />
                ))}
            </div>
        </Section>
    );
}
