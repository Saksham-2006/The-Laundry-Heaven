import call from "../../assets/Contact/call.svg";
import whatsapp from "../../assets/Contact/whatsapp.svg";

function QuickMenue() {
    return (
        <>
            <div className="flex flex-col">
                <a className="text-white" href="tel:+919136981212">
                    <button className="rounded-full border-3 border-black bg-white px-4 py-2 font-mono font-bold text-white mb-2">
                        <img src={call} alt="" className="w-5 py-2" />
                    </button>
                </a>
                <a href="https://wa.me/8447700175" target="_blank">
                    <button className="rounded-full border-3 border-black bg-white px-4 py-2 font-mono font-bold text-white">
                        <img src={whatsapp} alt="" className="w-5 py-2" />
                    </button>
                </a>
            </div>
        </>
    )
}

export default QuickMenue