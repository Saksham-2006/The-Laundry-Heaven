import { useEffect, useState, Children } from "react";

export default function Carousel({ children }) {
    const [current, setCurrent] = useState(0);
    const [cardsPerView, setCardsPerView] = useState(3);

    useEffect(() => {
        function updateCardsPerView() {
            if (window.innerWidth < 768) {
                setCardsPerView(1);
            } else if (window.innerWidth < 1024) {
                setCardsPerView(2);
            } else {
                setCardsPerView(3);
            }
        }

        updateCardsPerView();

        window.addEventListener("resize", updateCardsPerView);

        return () => window.removeEventListener("resize", updateCardsPerView);
    }, []);
    const items = Children.toArray(children);
    const totalCards = items.length;
    const maxIndex = totalCards - cardsPerView;

    function next() {
        setCurrent((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }

    function previous() {
        setCurrent((prev) => (prev <= 0 ? maxIndex : prev - 1));
    }

    return (
        <div className="relative overflow-hidden">

            <div
                className="flex transition-transform duration-500"
                style={{
                    transform: `translateX(-${current * (100 / cardsPerView)}%)`,
                }}
            >
                {items.map((child, index) => (
                    <div
                        key={index}
                        style={{
                            minWidth: `${100 / cardsPerView}%`,
                        }}
                    >
                        {child}
                    </div>
                ))}
            </div>

            <button
                onClick={previous}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border rounded-full w-10 h-10"
            >
                ❮
            </button>

            <button
                onClick={next}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border rounded-full w-10 h-10"
            >
                ❯
            </button>

        </div>
    );
}