import { useEffect, useState } from "react";
import google from "../../assets/google.svg";
import star from "../../assets/star.svg";

export default function Testimonials() {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/api/reviews`)
            .then((res) => res.json())
            .then(setData)
            .catch(console.error);
    }, []);

    if (!data) return <h2>Loading...</h2>;
    const st = <img src={star} alt="" width={20} className="mr-2" />
    return (
        <>
            <div className="flex w-full flex-wrap justify-center">
                <div className="mb-5 w-full text-center">

                    <h2 className="text-2xl font-bold">{data.businessName}</h2>
                    <p className="font-bold flex justify-center">
                        <img src={star} alt="" width={20} className="mr-2" /> {data.rating} ({data.totalReviews} Reviews)
                    </p>
                </div>

                {data.reviews.map((review) => (
                    <div key={review.name} className="w-80 border-3 rounded-2xl p-5 m-10 justify-between flex flex-col pb-3">
                        <div>
                            <div className="flex border-b-2 pb-4 mb-4 items-center">

                                <img
                                    src={review.authorAttribution.photoUri}
                                    width={50}
                                    alt={review.authorAttribution.displayName}
                                    className="border-2 rounded-full mr-5 h-13"
                                />
                                <div>
                                    <h3 className="font-bold">{review.authorAttribution.displayName}</h3>
                                    <p className="flex">

                                        {[...Array(review.rating)].map((_, index) => (
                                            <img key={index} src={star} alt="Star" width={20} />
                                        ))}
                                    </p>
                                </div>
                            </div>

                            <p>{review.text.text}</p>
                        </div>
                        <a href="https://www.google.com/search?sca_esv=299d7fdae20ad544&cs=1&hl=en-IN&si=APenkKm7iecQ4G6P-TsbSMFKIQtv3EFIqRAFw-i8uEbk55Z-_91ASc4HA4XO5dg3GocdHRMkD38ZghM2tVNQ38y7XZ_RwkuuFaZv2dzGVP_YPSV-XVzn_2VImVkyLlaX7QM5AGe2CxN4JyM6rl5zaoX5zZSslLoRpA%3D%3D&q=Laundry+Basket+And+Drycleaners+Reviews&sa=X&ved=2ahUKEwiTk7m9ufiVAxU5zTgGHTNCBVUQ0bkNegQIKBAI&biw=1536&bih=695&dpr=1.25" target="_blank">
                            <div className="flex border-t-2 pt-3 mt-3 justify-center bg-amber-200 cursor-pointer">
                                <img src={google} alt="" width={30} />
                                <p className="text-2xl font-mono font-extrabold pl-3">READ MORE</p>
                            </div>
                        </a>
                    </div>
                ))}
            </div>
        </>
    );
}