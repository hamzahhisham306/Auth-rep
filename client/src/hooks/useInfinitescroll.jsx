import { useEffect, useRef, useCallback } from 'react';

const useInfiniteScroll = ({
    loadMore,
    hasMore,
    isLoading,
    threshold = 0.1,
    rootMargin = '50px'
}) => {
    const observerTarget = useRef(null);

    const handleObserver = useCallback(
        (entries) => {
            const [entry] = entries;

            if (entry.isIntersecting && hasMore && !isLoading) {
                loadMore();
            }
        },
        [loadMore, hasMore, isLoading]
    );

    useEffect(() => {
        const currentTarget = observerTarget.current;
        const observer = new IntersectionObserver(handleObserver, {
            threshold,
            rootMargin,
        });

        if (currentTarget) {
            observer.observe(currentTarget);
        }

        return () => {
            if (currentTarget) {
                observer.unobserve(currentTarget);
            }
        };
    }, [handleObserver, threshold, rootMargin]);

    return { observerTarget };
};

export default useInfiniteScroll;