import { useState } from "react";

export default function BookServiceModal({
    service,
    onClose,
}) {
    const [alert, setAlert] = useState({
        show: false,
        type: "",
        message: "",
    });
    const showAlert = (type, message) => {
        setAlert({
            show: true,
            type,
            message,
        });
        setTimeout(() => {
            setAlert((prev) => ({
                ...prev,
                show: false,
            }));
        }, 3000);
    };
    const [bookingData, setBookingData] = useState({
        name: "",
        phone: "",
        address: "",
        service: service.title,
        pickupDate: "",
        pickupTime: "",
    });
    const handleChange = (e) => {
        const { name, value } = e.target;

        setBookingData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (
            !bookingData.name ||
            !bookingData.phone ||
            !bookingData.address ||
            !bookingData.service ||
            !bookingData.pickupDate ||
            !bookingData.pickupTime
        ) {
            showAlert("Fail", "Form incomplete");
            return;
        }
        try {
            console.log(bookingData);
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/book-service`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(bookingData),
            });
            const data = await response.json();
            if (!response.ok) {
                showAlert("error", data.message);
                return;
            }
            showAlert("success", "Booked");
        } catch (error) {
            showAlert("error", "Something went wrong. Please try again.");
            console.error(error);

            res.status(500).json({
                success: false,
                message: error.message,
                code: error.code,
                stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
            });
        }
        setBookingData({
            name: "",
            phone: "",
            address: "",
            service: service.title,
            pickupDate: "",
            pickupTime: "",
        });
        setTimeout(() => {
            onClose();
        }, 500);
    };
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-5">
            {alert.show && (
                <div
                    className={`fixed bottom-6 right-6 z-50 rounded-xl px-6 py-4 shadow-xl transition-all duration-300
        ${alert.type === "success"
                            ? "border-teal-500 border-3 text-teal-600 font-extrabold bg-teal-100"
                            : "border-red-500 border-3 text-red-600 font-extrabold bg-red-100"
                        }`}
                >
                    {alert.message}
                </div>
            )}
            <div className="bg-white rounded-2xl p-4 w-full max-w-lg relative border-3">
                <div className="border-b-2 mb-8">

                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-xl font-bold border-2 px-1.5 rounded-full hover:bg-mist-300"
                    >
                        ✕
                    </button>

                    <h2 className="text-2xl font-bold mb-3">
                        Book Service
                    </h2>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="flex mb-3 justify-between flex-col md:flex-row">
                        <label className="block font-bold pb-1">
                            Name:
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={bookingData.name}
                            onChange={handleChange}
                            placeholder="Enter your name"
                            className="border rounded-lg py-1 px-3 md:w-80 w-full"
                        />
                    </div>
                    <div className="flex mb-3 justify-between flex-col md:flex-row">
                        <label className="block font-bold pb-1">
                            Phone Number:
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            value={bookingData.phone}
                            onChange={handleChange}
                            placeholder="9876543210"
                            className="border rounded-lg py-1 px-3 md:w-80 w-full"
                        />
                    </div>
                    <div className="flex mb-3 justify-between flex-col md:flex-row">
                        <label className="block font-bold pb-1">
                            Address:
                        </label>

                        <textarea
                            name="address"
                            value={bookingData.address}
                            onChange={handleChange}
                            rows="3"
                            placeholder="Enter pickup address"
                            className="border rounded-lg py-1 px-3 resize-none md:w-80 w-full"
                        />
                    </div>
                    <div className="flex mb-5 justify-between flex-col md:flex-row">
                        <label className="block font-bold pb-1">
                            Service:
                        </label>

                        <select
                            name="service"
                            value={bookingData.service}
                            onChange={handleChange}
                            className="border rounded-lg py-2 px-3 md:w-80 w-full"
                        >
                            <option>Laundry</option>
                            <option>Dry Clean</option>
                            <option>Steam Iron</option>
                            <option>Shoe Spa</option>
                            <option>Curtain Care</option>
                            <option>Sofa Spa</option>
                            <option>Bag Revival</option>
                            <option>Garment Care</option>
                            <option>Home and Auto Fabrics</option>
                            <option>Wedding Couture</option>
                            <option>Carpet Refresh</option>
                            <option>Leather Care</option>
                            <option>Silk and Satin Wear</option>
                            <option>Kids Wear</option>
                            <option>Blazer & Suit Care</option>
                            <option>Sweater & Wool Care</option>
                            <option>Winter Wear Care</option>
                        </select>
                    </div>
                    <div className="flex mb-3 justify-between">

                        <div className="">
                            <label className="block font-bold">
                                Pickup Date:
                            </label>

                            <input
                                type="date"
                                name="pickupDate"
                                value={bookingData.pickupDate}
                                onChange={handleChange}
                                className="w-full border rounded-lg py-1 px-3 mt-1"
                            />
                        </div>
                        <div className="">
                            <label className="block font-bold">
                                Pickup Time:
                            </label>

                            <input
                                type="time"
                                name="pickupTime"
                                value={bookingData.pickupTime}
                                onChange={handleChange}
                                className="w-full border rounded-lg py-1 px-3 mt-1"
                            />
                        </div>
                    </div>
                    <div className="flex mt-8">
                        <button
                            type="button"
                            onClick={onClose}
                            className="font-bold rounded-l-lg bg-red-400 hover:bg-red-500 border-2 w-full py-2"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="font-bold rounded-r-lg border-l-0 bg-teal-400 hover:bg-teal-500 text-black w-full border-2 border-black py-2"
                        >
                            Book Now
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}