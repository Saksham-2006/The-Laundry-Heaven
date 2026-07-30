import Map from "../Map/Map"
export default function Footer() {
    return (
        <>
            <div className="w-full p-5 flex bg-mist-900 items-center md:flex-row flex-col justify-center rounded-t-2xl">
                <Map className="md:flex-1"></Map>

                <div className="m-5 mb-0 flex flex-col justify-between md:flex-2">
                    <div className="flex justify-around flex-col lg:flex-row">

                        <div className="md:w-100">
                            <div>
                                <h5 className="font-bold text-white text-lg lg:mb-10 mb-3">
                                    CONTACT US:
                                </h5>
                            </div>
                            <address>
                                <p className="text-white mb-5"> Shop No.1,2,3, 4SKG Market, Sec-141(Shahdra), Opposite Shanti Niketan Society Sec-143.</p>
                                <p><a className="text-white" href="tel:+919136981212">+91 9136981212</a></p>
                                <p className="mb-5"><a className="text-white" href="tel:+918447700715">+91 8447700715</a></p>
                                <a href="mailto:dryclean.laundrybasket@gmail.com" className="text-white">Send email to: dryclean.laundrybasket@gmail.com</a>
                            </address>
                        </div>
                        <div className="flex justify-between mt-10 lg:mt-0">
                            <div className="md:flex-1 lg:mr-10">
                                <h5 className="font-bold text-white text-lg lg:mb-10 mb-3">
                                    QUICK LINKS:
                                </h5>
                                <div className="flex flex-col">
                                    <a href="/" className="text-white">Home</a>
                                    <a href="/about" className="text-white">About</a>
                                    <a href="/services" className="text-white">Services</a>
                                    <a href="/gallery" className="text-white">Gallery</a>
                                    <a href="/contact" className="text-white">Contact</a>
                                    <a href="/services" className="text-white">Book</a>
                                </div>
                            </div>

                            <div className="md:flex-1">
                                <h5 className="font-bold text-white text-lg lg:mb-10 mb-3">
                                    OUR SERVICES:
                                </h5>
                                <div className="flex flex-col">
                                    <a href="/services" className="text-white">Dry Clean</a>
                                    <a href="/services" className="text-white">Laundry</a>
                                    <a href="/services" className="text-white">Steam Iron</a>
                                    <a href="/services" className="text-white">Sofa Cleaning</a>
                                    <a href="/services" className="text-white">Leather Care</a>
                                    <a href="/services" className="text-white">Shoe Spa</a>
                                    <a href="/services" className="text-white">Starch / Charak / Polish</a>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className="border-t-white border-t-2 pt-3 mt-10 lg:mt-5">
                        <p className="text-white text-center">© Laundry Basket & Drycleaners 2021 All rights Reserved</p>
                    </div>
                </div>
            </div>
        </>
    )
}