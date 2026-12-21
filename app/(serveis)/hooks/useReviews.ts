import { useState, useEffect, useCallback } from 'react';

interface Review {
    review: string;
    author: string;
}

export const useReviews = (reviews: Review[]) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [transitionCount, setTransitionCount] = useState(0);
    
    // Filtrar reviews vacíos
    const validReviews = Array.isArray(reviews) 
        ? reviews.filter(r => typeof r === 'object' && r.review && r.review.trim())
        : [];

    const handlePrev = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev === 0 ? validReviews.length - 1 : prev - 1));
        setTransitionCount(prev => prev + 1);
    };

    const reviewCount = validReviews.length;
    const handleNext = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev === reviewCount - 1 ? 0 : prev + 1));
        setTransitionCount(prev => prev + 1);
    }, [reviewCount]);

    // Auto-play cada 30 segundos
    useEffect(() => {
        if (reviewCount <= 1) return;

        const interval = setInterval(() => {
            handleNext();
        }, 30000);

        return () => clearInterval(interval);
    }, [currentIndex, reviewCount, handleNext]);

    const mobileReview = validReviews[currentIndex];

    const slideVariants = {
        enter: {
            opacity: 0
        },
        center: {
            opacity: 1
        },
        exit: {
            opacity: 0
        }
    };

    return {
        validReviews,
        currentIndex,
        direction,
        transitionCount,
        mobileReview,
        handlePrev,
        handleNext,
        slideVariants,
    };
};
