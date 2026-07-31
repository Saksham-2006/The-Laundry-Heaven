import { useState } from "react";
import send from "../../assets/Contact/send.svg";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });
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
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/contact`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            showAlert("success", data.message);

            setFormData({
                name: "",
                email: "",
                phone: "",
                message: "",
            });

        } catch (error) {
            console.error(error);

            res.status(500).json({
                success: false,
                message: error.message,
                code: error.code,
                stack: process.env.NODE_ENV === "development" ? error.stack : undefined,
            });
        }
    };

    return (
        <>
            <div className="bg-white rounded-2xl p-8 border-3 m-5">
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

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                        <label className="block mb-2 font-bold">
                            Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block mb-2 font-bold">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="block mb-2 font-bold">
                            Phone
                        </label>
                        <input
                            type="tel"
                            name="phone"
                            placeholder="Enter your phone number"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <label className="block mb-2 font-bold">
                            Message
                        </label>
                        <textarea
                            rows="5"
                            name="message"
                            placeholder="Write your message..."
                            value={formData.message}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-lg px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                    </div>

                    {/* Button */}
                    <button
                        type="submit"
                        className="w-full flex bg-teal-300 hover:bg-teal-400 justify-center text-black font-semibold py-3 transition border-t-2"
                    >
                        <span><img src={send} alt="" className="w-6 mr-2" /></span>
                        Send Message
                    </button>
                </form>
            </div>
        </>
    );
}