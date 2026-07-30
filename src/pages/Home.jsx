import laundry from "../assets/laundry.svg";
import BookButton from "../components/bookButton/BookButton";
import Card from "../components/SlideShow/Card";
import ExploreButton from "../components/ExploreButton/ExploreButton";
import Delivered from "../components/Animation/Delivered";
import Schedule from "../components/Animation/Schedule";
import Cleaning from "../components/Animation/Cleaning";
import Collect from "../components/Animation/Collect";
import Testimonials from "../components/Testimonials/Testimonials";
import Carousel from "../components/Carousel/Carousel";
import google from "../assets/google.svg";

export default function Home() {
    return (
        <>
            <div className="mt-20 flex flex-col lg:flex-row items-center justify-center">
                <div className="flex m-5 lg:m-20">
                    <img
                        src={laundry}
                        alt="laundry"
                        className="w-80 lg:w-100 h-auto"
                    />
                </div>
                <div className="w-[80vw] text-center lg:text-start lg:w-[40vw] m-10">
                    <h1 className="font-bold text-7xl mb-5">
                        Fresh Clothes.
                    </h1>
                    <h1 className="font-bold text-7xl mb-5">
                        Zero Hassle.
                    </h1>
                    <p className="font-medium text-2xl mb-5">
                        Professional laundry, dry cleaning, and ironing services with convenient pickup and delivery. Enjoy fresh, spotless clothes while we take care of the hard work.
                    </p>
                    <div>
                        <a href="/services" className="mr-5">
                            <BookButton />
                        </a>
                        <a href="/contact" className="rounded-full px-3 py-2.5 font-bold font-mono bg-amber-400 text-white">
                            CONTACT
                        </a>
                    </div>
                </div>
            </div>
            <div className="flex flex-col mb-20 mt-10">
                <div className="text-center mb-12 text-5xl font-bold">
                    <h1>Quick Stats</h1>
                </div>
                <Card></Card>
                <a href="/services">
                    <div className="p-10 text-center">
                        <ExploreButton></ExploreButton>
                    </div>
                </a>
            </div>
            <div className="flex flex-col mb-10 mt-10">
                <div className="text-center mb-5 text-5xl font-bold">
                    <h1>Our Process</h1>
                </div>
                <div className="p-10 flex md:flex-row flex-col justify-around align-middle items-center ">
                    <div className="text-center flex-col">
                        <h1 className="text-2xl font-bold">1. Schedule Pickup</h1>
                        <div className="flex items-center min-h-55">
                            <Schedule></Schedule>
                        </div>
                    </div>
                    <div className="text-center flex-col">
                        <h1 className="text-2xl font-bold">2. We Collect</h1>
                        <div className="flex min-h-55">
                            <Collect></Collect>
                        </div>
                    </div>
                    <div className="text-center flex-col">
                        <h1 className="text-2xl font-bold">3. Professional Cleaning</h1>
                        <div className="flex items-center min-h-55 justify-center">
                            <Cleaning></Cleaning>
                        </div>
                    </div>
                    <div className="text-center flex-col">
                        <h1 className="text-2xl font-bold">4. Delivered Fresh</h1>
                        <div className="flex items-center min-h-55">
                            <Delivered></Delivered>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col mb-10 mt-10">
                <div className="text-center mb-5 text-5xl font-bold">
                    <h1>Our Testimonials</h1>
                </div>
                <div className="">
                    <Testimonials></Testimonials>
                </div>
            </div>
            <div className="flex flex-col mb-10 mt-20 justify-center items-center">
                <div className="text-center text-5xl font-bold">
                    <h1>Our Staff</h1>
                </div>
                <div className="w-4/5">
                    <Carousel>
                        <div className="p-5 h-73 md:h-80 m-12 md:m-20 mt-10 flex flex-col items-center justify-between">
                            <div className="p-3 border-3 rounded-full">
                                <img src={google} alt="" width={180} />
                            </div>
                            <h1 className="text-4xl font-bold">Staff 1</h1>
                        </div>
                        <div className="p-5 h-73 md:h-80 m-12 md:m-20 mt-10 flex flex-col items-center justify-between">
                            <div className="p-3 border-3 rounded-full">
                                <img src={google} alt="" width={180} />
                            </div>
                            <h1 className="text-4xl font-bold">Staff 2</h1>
                        </div>
                        <div className="p-5 h-73 md:h-80 m-12 md:m-20 mt-10 flex flex-col items-center justify-between">
                            <div className="p-3 border-3 rounded-full">
                                <img src={google} alt="" width={180} />
                            </div>
                            <h1 className="text-4xl font-bold">Staff 3</h1>
                        </div>
                        <div className="p-5 h-73 md:h-80 m-12 md:m-20 mt-10 flex flex-col items-center justify-between">
                            <div className="p-3 border-3 rounded-full">
                                <img src={google} alt="" width={180} />
                            </div>
                            <h1 className="text-4xl font-bold">Staff 4</h1>
                        </div>
                        <div className="p-5 h-73 md:h-80 m-12 md:m-20 mt-10 flex flex-col items-center justify-between">
                            <div className="p-3 border-3 rounded-full">
                                <img src={google} alt="" width={180} />
                            </div>
                            <h1 className="text-4xl font-bold">Staff 5</h1>
                        </div>
                    </Carousel>
                </div>
            </div>
        </>
    );
}